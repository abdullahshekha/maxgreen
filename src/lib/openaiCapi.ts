// ChatGPT Ads Conversions API (server-to-server). Sends the same "lead_created" conversion the browser
// pixel reports, with the same event_id so OpenAI de-duplicates the two. Never throws and never blocks a
// lead: any failure is logged and swallowed. Needs OPENAI_CAPI_KEY; without it this is a no-op.
// Docs: https://learn.chatgpt.com/ads/conversions-api (event structure), /ads/measurement-pixel (event_id).
import { OPENAI_PIXEL_ID } from "@/lib/gtag";

const ENDPOINT = "https://bzr.openai.com/v1/events";

interface LeadEventInput {
  eventId: string;
  sourceUrl: string; // must include scheme and host
  oppref?: string; // OpenAI click reference, from the pixel's __oppref cookie
  obref?: string; // browser reference, from the pixel's __obref cookie
  ipAddress?: string;
  userAgent?: string;
}

export async function sendLeadCreatedEvent(input: LeadEventInput): Promise<void> {
  const key = process.env.OPENAI_CAPI_KEY;
  if (!key) return;

  const user: Record<string, string> = {};
  if (input.obref) user.obref = input.obref;
  if (input.ipAddress) user.ip_address = input.ipAddress;
  if (input.userAgent) user.user_agent = input.userAgent;

  const event: Record<string, unknown> = {
    id: input.eventId,
    type: "lead_created",
    timestamp_ms: Date.now(),
    action_source: "web",
    source_url: input.sourceUrl,
    data: { type: "customer_action" },
  };
  if (input.oppref) event.oppref = input.oppref;
  if (Object.keys(user).length) event.user = user;

  try {
    const res = await fetch(`${ENDPOINT}?pid=${encodeURIComponent(OPENAI_PIXEL_ID)}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ events: [event], integration_source: "maxgreen-website" }),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) {
      console.error(`[contact-api][openai-capi] HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
    }
  } catch (error) {
    console.error("[contact-api][openai-capi] send failed:", error);
  }
}
