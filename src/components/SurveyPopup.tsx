"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { X, CheckCircle2, Sun, Loader2 } from "lucide-react";
import { trackConversion, newEventId } from "@/lib/gtag";
import { isValidPkPhone } from "@/lib/phone";
import { getRecaptchaToken, loadRecaptcha } from "@/lib/recaptcha";
import { getAttribution } from "@/lib/attribution";

const GEYSER_MODELS = [
  { value: "150 Liters", label: "150 Liters" },
  { value: "200 Liters", label: "200 Liters" },
  { value: "300 Liters", label: "300 Liters" },
];

export default function SurveyPopup() {
  const pathname = usePathname();
  const router = useRouter();
  const isGeyser = pathname?.startsWith("/solar-geyser") ?? false;
  const dismissKey = isGeyser ? "geyser_survey_dismissed" : "survey_dismissed";
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    capacity: "",
    website: "", // honeypot — hidden from real users, left blank; bots tend to fill every field. Named "website" rather than "company"/"organization" so browser autofill (which maps those names to a saved profile) never fills it for a real visitor.
  });

  useEffect(() => {
    setIsVisible(false);
    if (pathname === "/thank-you" || sessionStorage.getItem(dismissKey)) return;
    const timer = setTimeout(() => setIsVisible(true), isGeyser ? 10000 : 15000);
    return () => clearTimeout(timer);
  }, [dismissKey, isGeyser, pathname]);

  const dismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem(dismissKey, "1");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const phone = form.phone.replace(/\s+/g, "");
    if (!isValidPkPhone(phone)) {
      setErrorMessage("Enter a valid mobile number.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const eventId = newEventId();
      const recaptchaToken = await getRecaptchaToken(isGeyser ? "geyser_popup_submit" : "survey_popup_submit");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone,
          city: form.city,
          capacity: form.capacity,
          message: isGeyser
            ? "Requested via the solar geyser popup."
            : "Requested via the free solar survey popup.",
          source: isGeyser ? "solar-geyser-order" : "survey-popup",
          website: form.website,
          recaptchaToken,
          eventId,
          attribution: getAttribution(),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      trackConversion("lead_form_submit", isGeyser ? "solar-geyser" : undefined, eventId);
      setIsSubmitted(true);
      setStatus("idle");
      sessionStorage.setItem(dismissKey, "1");
      router.push("/thank-you");
    } catch {
      setErrorMessage("Something went wrong. Please try again or call us directly.");
      setStatus("error");
    }
  };

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center overflow-y-auto p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && dismiss()}
    >
      {/* Close button — fixed to the viewport (not the card) so it's always reachable, even if the card is taller than the screen */}
      <button
        onClick={dismiss}
        aria-label="Close popup"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[110] w-9 h-9 rounded-full bg-white shadow-lg hover:bg-gray-100 flex items-center justify-center text-gray-700 transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="relative w-full max-w-md my-8 sm:my-0 bg-white rounded-3xl shadow-2xl overflow-hidden animate-fade-up">
        {/* Green header band */}
        <div className="bg-green-950 px-8 pt-8 pb-6 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-600/20 border border-green-400/30 mb-4">
            <Sun className="w-7 h-7 text-green-400" />
          </div>
          <h2 className="text-2xl font-extrabold text-white mb-1">
            {isGeyser ? "Place Your Order for Solar Geyser" : "Get Your FREE Solar Survey"}
          </h2>
          <p className="text-green-300 text-sm">
            {isGeyser
              ? "Tell us your size and our team will call you to confirm."
              : "Professional site assessment — absolutely no cost."}
          </p>
        </div>

        {/* Body */}
        <div className="px-8 py-7">
          {isSubmitted ? (
            <div className="text-center py-4">
              <CheckCircle2 className="w-14 h-14 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-extrabold text-gray-900 mb-2">
                We&apos;ll Be in Touch!
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                {isGeyser
                  ? "Thank you! Our team will contact you shortly about your solar geyser."
                  : "Thank you! Our team will contact you shortly to schedule your free solar survey."}
              </p>
              <button
                onClick={dismiss}
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-full transition-all duration-200"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} onFocus={loadRecaptcha} className="space-y-4">
              {/* Honeypot — hidden from sighted users and screen readers, bots tend to fill every field */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="absolute -left-[9999px] w-px h-px overflow-hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Full Name <span className="text-green-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ahmed Khan"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none text-gray-900 text-sm transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Phone Number <span className="text-green-600">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="0300 1234567"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none text-gray-900 text-sm transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  City <span className="text-green-600">*</span>
                </label>
                <select
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none text-gray-900 text-sm transition-colors bg-white"
                >
                  <option value="">Select your city</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Lahore">Lahore</option>
                  <option value="Islamabad">Islamabad</option>
                </select>
              </div>

              {isGeyser ? (
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">
                    Geyser Size <span className="text-green-600">*</span>
                  </label>
                  <select
                    required
                    value={form.capacity}
                    onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none text-gray-900 text-sm transition-colors bg-white"
                  >
                    <option value="">Select a size</option>
                    {GEYSER_MODELS.map((m) => (
                      <option key={m.value} value={m.value}>{m.label}</option>
                    ))}
                  </select>
                </div>
              ) : (
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Solar Capacity Required (kW){" "}
                  <span className="text-gray-400 font-normal">— Optional</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. 5 kW, 10 kW, Not sure"
                  value={form.capacity}
                  onChange={(e) =>
                    setForm({ ...form, capacity: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none text-gray-900 text-sm transition-colors"
                />
              </div>
              )}

              {status === "error" && (
                <p className="text-red-500 text-sm">{errorMessage}</p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-bold py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg mt-2"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  isGeyser ? "Place My Order" : "Book My Free Survey"
                )}
              </button>

              <p className="text-center text-xs text-gray-400">
                {isGeyser ? "No spam. No commitments. Our team confirms by phone." : "No spam. No commitments. Just a free expert visit."}
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
