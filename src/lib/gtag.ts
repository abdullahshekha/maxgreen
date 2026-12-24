export const GOOGLE_ADS_ID = "AW-677487887";
export const GA4_ID = "G-8LD4K709ZV";
export const CLARITY_PROJECT_ID = "y7vjneung2";
export const META_PIXEL_ID = "2338526033244683";
export const OPENAI_PIXEL_ID = "SLhJkNtMXWAjNTgy5U75tG";

type ConversionLabel = "whatsapp_click" | "phone_click" | "email_click" | "lead_form_submit";

const CONVERSION_SEND_TO: Record<ConversionLabel, string> = {
  whatsapp_click: `${GOOGLE_ADS_ID}/UN6wCJqAiI4bEI_KhsMC`,
  phone_click: `${GOOGLE_ADS_ID}/q2QVCO6XkY4bEI_KhsMC`,
  email_click: `${GOOGLE_ADS_ID}/IM9lCPGXkY4bEI_KhsMC`,
  lead_form_submit: `${GOOGLE_ADS_ID}/bX9BCO6J6YEYEI_KhsMC`,
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    oaiq?: (...args: unknown[]) => void;
  }
}

// Meta Pixel standard events: form submits are Lead, every click-to-contact is Contact
const META_EVENT: Record<ConversionLabel, { event: "Lead" | "Contact"; method?: string }> = {
  whatsapp_click: { event: "Contact", method: "whatsapp" },
  phone_click: { event: "Contact", method: "phone" },
  email_click: { event: "Contact", method: "email" },
  lead_form_submit: { event: "Lead" },
};

// contentName tags the Meta event (e.g. "solar-geyser" on Lead) so audiences can be split by product
// One ID per form submission: sent to the browser pixel and to /api/contact so the server-side
// ChatGPT Ads event is recognised as the same conversion and not counted twice.
export function newEventId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `evt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function trackConversion(label: ConversionLabel, contentName?: string, eventId?: string) {
  if (typeof window === "undefined") return;
  if (window.gtag) {
    window.gtag("event", "conversion", { send_to: CONVERSION_SEND_TO[label] });
  }
  if (window.fbq) {
    const { event, method } = META_EVENT[label];
    const name = contentName ?? method;
    window.fbq("track", event, name ? { content_name: name } : {});
  }
  // ChatGPT Ads pixel: only form submits are reported, as the standard "lead_created" customer action
  if (window.oaiq && label === "lead_form_submit") {
    window.oaiq("measure", "lead_created", { type: "customer_action" }, eventId ? { event_id: eventId } : {});
  }
}
