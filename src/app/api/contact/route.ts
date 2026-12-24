import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { appendLeadToSheet } from "@/lib/googleSheets";
import { sendLeadCreatedEvent } from "@/lib/openaiCapi";

export const runtime = "nodejs";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false,
  },
  // A dead or unreachable mail server must never hold the form open (nodemailer's defaults are ~2 minutes).
  connectionTimeout: 10_000,
  greetingTimeout: 10_000,
  socketTimeout: 15_000,
});

const RECAPTCHA_SCORE_THRESHOLD = 0.5;

// Verifies a reCAPTCHA v3 token with Google. Fails open (treats as passing) if the
// secret isn't configured or the token is missing — a broken/blocked script should
// never be the reason a real lead gets rejected.
async function verifyRecaptcha(token: string | undefined): Promise<{ ok: boolean; score: number | null }> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret || !token) {
    return { ok: true, score: null };
  }

  // Any failure here (network hiccup, Google outage, bad response) must fail open —
  // a lead should never be lost because a *verification* call broke, only because
  // the score genuinely came back low.
  try {
    const params = new URLSearchParams({ secret, response: token });
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });
    const data = await res.json();
    const score = typeof data.score === "number" ? data.score : null;
    return { ok: !!data.success && score !== null && score >= RECAPTCHA_SCORE_THRESHOLD, score };
  } catch (error) {
    console.error("[contact-api][recaptcha] verification call failed, failing open:", error);
    return { ok: true, score: null };
  }
}

export async function POST(request: NextRequest) {
  const { name, phone, email, city, capacity, message, source, website, recaptchaToken, attribution, eventId } =
    await request.json();

  // Client-supplied, so treat as untrusted text: strings only, length-capped.
  const attr = (key: string): string =>
    typeof attribution?.[key] === "string" ? attribution[key].slice(0, 300) : "";
  const channel = attr("channel") || "Unknown";
  // Collapse detailed channels into the three sources the client reports on.
  // "Meta (Untagged)" is counted as Meta: the visitor came from Facebook/Instagram with
  // Meta's click ID but the ad has no UTM tags, so paid vs organic post can't be told apart.
  const trafficSource =
    channel === "Organic Search"
      ? "SEO"
      : channel === "Google Ads"
        ? "Google Ads"
        : channel === "Meta Ads" || channel === "Meta (Untagged)"
          ? "Meta"
          : "Other";
  const esc = (v: string): string =>
    v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

  // Honeypot — a hidden field real users never see or fill. If it's filled, it's a bot.
  // Return a fake success so the bot doesn't learn to adapt, but skip all processing.
  // Named "website" (not "company"/"organization") so browser autofill — which maps
  // those names to a saved profile value — can never silently fill it for a real visitor
  // and get their genuine submission dropped here by mistake.
  if (website) {
    console.warn(`[contact-api][honeypot] blocked submission — website field was: "${website}"`);
    return NextResponse.json({ success: true });
  }

  if (!name || !phone || !city) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Logged for visibility, never blocks — same "don't risk losing a real lead"
  // philosophy as the honeypot. Revisit once real traffic gives us score data to tune against.
  const recaptchaResult = await verifyRecaptcha(recaptchaToken);
  if (!recaptchaResult.ok) {
    console.warn(`[contact-api][recaptcha] low score, allowing anyway — score=${recaptchaResult.score}`);
  }

  const isGeyserOrder = source === "solar-geyser-order";

  let sheetOk = false;
  let emailOk = false;

  // Durable backup write — always attempted, never blocks the email path below.
  try {
    await appendLeadToSheet({
      timestamp: new Date().toISOString(),
      name,
      phone,
      email: email || "Not provided",
      city,
      capacity: capacity || "Not specified",
      message: message || "No additional message",
      source: ["survey-popup", "solar-geyser-order"].includes(source) ? source : "contact-form",
      channel,
      traffic_source: trafficSource,
      landing_page: attr("landingPage"),
      submit_page: attr("submitPage"),
      referrer: attr("referrer"),
      utm_source: attr("utmSource"),
      utm_medium: attr("utmMedium"),
      utm_campaign: attr("utmCampaign"),
      gclid: attr("gclid") ? "yes" : "",
      fbclid: attr("fbclid") ? "yes" : "",
    });
    sheetOk = true;
  } catch (error) {
    console.error("[contact-api][sheets] append failed:", error);
  }

  // ChatGPT Ads server-side conversion (same event_id as the browser pixel, so it is de-duplicated).
  // Sent as soon as the lead is safely stored, before the slower email step. Never throws.
  let capiSent = false;
  const sendCapi = async () => {
    capiSent = true;
    const safeId = typeof eventId === "string" && eventId.length > 0 && eventId.length <= 100 ? eventId : crypto.randomUUID();
    const page = attr("submitPage");
    await sendLeadCreatedEvent({
      eventId: safeId,
      sourceUrl: "https://www.maxgreenenergy.com.pk" + (page.startsWith("/") ? page : "/"),
      oppref: request.cookies.get("__oppref")?.value || undefined,
      obref: request.cookies.get("__obref")?.value || undefined,
      ipAddress: request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined,
      userAgent: request.headers.get("user-agent") || undefined,
    });
  };
  if (sheetOk) await sendCapi();

  // Email notifications — always attempted, never blocked by the sheet path above.
  try {
    const salesRecipients = (process.env.SALES_NOTIFY_EMAILS || process.env.SMTP_USER || "")
      .split(",")
      .map((addr) => addr.trim())
      .filter(Boolean);

    await transporter.sendMail({
      from: `"MaxGreen Energy" <${process.env.SMTP_USER}>`,
      to: salesRecipients,
      subject: `${isGeyserOrder ? "New Solar Geyser Order" : "New Quote Request"} — ${name} (${city})`,
      html: `
        <h2>${isGeyserOrder ? "New Solar Geyser Order" : "New Solar Quote Request"}</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email || "Not provided"}</p>
        <p><strong>City:</strong> ${city}</p>
        <p><strong>${isGeyserOrder ? "Order" : "Capacity Required"}:</strong> ${capacity || "Not specified"}</p>
        <p><strong>Message:</strong><br/>${message || "No additional message"}</p>
        <hr/>
        <p><strong>Traffic source:</strong> ${esc(channel)}${attr("referrer") ? ` (${esc(attr("referrer"))})` : ""}<br/>
        <strong>Landing page:</strong> ${esc(attr("landingPage")) || "Unknown"}<br/>
        <strong>Submitted from:</strong> ${esc(attr("submitPage")) || "Unknown"}</p>
      `,
    });

    if (email) {
      await transporter.sendMail({
        from: `"MaxGreen Energy" <${process.env.SMTP_USER}>`,
        to: email,
        subject: "We've Received Your Query — MaxGreen Energy",
        html: `
          <h2>Thank you for contacting MaxGreen Energy, ${name}!</h2>
          <p>We've received your query and one of our representatives will get back to you within <strong>24–48 hours</strong>.</p>
          <p>In the meantime, if you have any urgent questions, feel free to call us at <strong>+92 300 034 1048</strong>.</p>
          <br/>
          <p>Best regards,<br/>MaxGreen Energy Team</p>
        `,
      });
    }

    emailOk = true;
  } catch (error) {
    console.error("[contact-api][email] send failed:", error);
  }

  // Fallback: sheet write failed but the email went through, so the lead was still captured.
  if (!capiSent && emailOk) await sendCapi();

  if (!sheetOk && !emailOk) {
    console.error("[contact-api] DEGRADED: both sheet and email failed — lead NOT captured", {
      name,
      phone,
      city,
    });
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }

  if (!sheetOk || !emailOk) {
    console.error(`[contact-api] DEGRADED: sheet=${sheetOk} email=${emailOk}`);
  }

  return NextResponse.json({ success: true });
}
