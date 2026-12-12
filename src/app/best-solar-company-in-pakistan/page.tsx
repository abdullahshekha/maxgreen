import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import PageHero from "@/components/ui/PageHero";
import FAQ from "@/components/sections/FAQ";
import GoogleReviews, { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/components/sections/GoogleReviews";
import SiloGuides from "@/components/sections/SiloGuides";

// Pillar page of the "Pakistan" silo (see src/lib/silos.ts). Intent: someone researching which
// solar company to hire. It answers the question directly, gives a checklist that works for any
// company, then shows how MaxGreen measures up using only facts stated elsewhere on the site.
// Do not add certifications, awards, prices or financing claims here until MaxGreen confirms them.
export const metadata: Metadata = {
  title: "Best Solar Company in Pakistan: How to Choose in 2026 | MaxGreen",
  description:
    "How to pick the best solar company in Pakistan: 7 checks on certification, net metering, equipment, warranty and reviews, and how MaxGreen Energy measures up.",
  alternates: { canonical: "/best-solar-company-in-pakistan" },
};

const checks = [
  {
    check: "Certified and approved to apply for net metering",
    ask: "Which certifications do you hold, and can I see the certificate numbers?",
    verify: "Cross-check the company against the certified-installer lists published by PPIB and the approvals your electricity company (K-Electric, LESCO, IESCO and others) requires. These lists are updated, so use the current version.",
  },
  {
    check: "Handles the net metering paperwork",
    ask: "Who prepares and submits the application, and how long does your electricity company usually take?",
    verify: "The rules changed in 2026 (NEPRA's Prosumer Regulations), so ask which rules apply to your system size and connection.",
  },
  {
    check: "Visits your property before quoting",
    ask: "Will you inspect the roof, shading, electrical panel and my bills before giving a price?",
    verify: "A quote sent over WhatsApp with no visit is a guess, not a design.",
  },
  {
    check: "Names the exact equipment",
    ask: "Which panel, inverter and battery models are in the quote?",
    verify: "Look up each datasheet and warranty. A wattage with no brand or model is not a specification.",
  },
  {
    check: "Clear warranty and after-sales",
    ask: "Who honours the manufacturer warranties, and what is covered after installation?",
    verify: "Get the installer's workmanship warranty and the support terms in writing.",
  },
  {
    check: "Real, similar past projects",
    ask: "Can you show completed installations of my size and type, and can I speak to those customers?",
    verify: "Visit a site if you can. Ask for projects in your city and of your system size.",
  },
  {
    check: "Reviews you can verify",
    ask: "Where can I read independent customer reviews?",
    verify: "Read the Google Business Profile reviews themselves, not a screenshot: look at how many there are, how recent, and whether the company replies.",
  },
];

// Credentials: copied from the certificates in /Certifications (supplied by the client 2026-12-12).
// The PPIB enlistment is capped at 500 kW and valid for Islamabad Capital Territory, Punjab and Sindh
// only, so keep this wording exact and never imply approval above those limits.
const credentials = [
  {
    title: "Government-enlisted solar installer",
    detail:
      "Enlisted by the Private Power & Infrastructure Board (PPIB), Ministry of Energy, as an installer in Category C-2 under the Alternative Energy Development Board (Certification) Regulations, 2021, for solar and wind on-grid and off-grid installations up to 500 kW in Islamabad Capital Territory, Punjab and Sindh.",
    ref: "Certificate No. CR/26/185/C-2, issued 20 November 2026, valid until 30 June 2027 and extendable by PPIB up to 19 November 2029.",
  },
  {
    title: "Pakistan Engineering Council licence",
    detail:
      "Licensed by the Pakistan Engineering Council as a constructor under its 1987 bye-laws, Category C4, with solar energy among its fields of specialisation.",
    ref: "Licence No. 22935, valid until 30 June 2027.",
  },
];

const evidence = [
  { stat: "2,100+", label: "solar installations completed" },
  { stat: "9+", label: "years of experience" },
  { stat: `${GOOGLE_RATING} / 5`, label: `from ${GOOGLE_REVIEW_COUNT} Google reviews` },
  { stat: "3", label: "cities served: Karachi, Lahore, Islamabad" },
];

const hubs = [
  { title: "Solar company in Karachi", text: "Office in DHA Phase 6, K-Electric net metering, 10 kW to 1 MW projects.", href: "/solar-solutions-company-karachi/" },
  { title: "Solar company in Lahore", text: "Office in DHA Phase 6, with LESCO net metering applications handled for you.", href: "/solar-solutions-lahore-company/" },
  { title: "Solar company in Islamabad", text: "Solar for Islamabad homes and businesses, with IESCO net metering applications handled for you.", href: "/solar-solutions-islamabad/" },
  { title: "Residential solar", text: "On-grid, hybrid and off-grid systems for homes.", href: "/solar-system-for-home/" },
  { title: "Commercial solar", text: "Offices, shops, schools, hospitals and other commercial buildings.", href: "/commercial/" },
  { title: "Industrial solar", text: "Large systems for factories and plants.", href: "/industrial/" },
];

// The visible text below is also what goes into the page's FAQPage schema (FAQ component).
const faqs = [
  {
    question: "Which is the best solar company in Pakistan?",
    answer:
      "There is no official ranking, so the best company for you is the one that passes the checks on this page: certified, handles net metering, inspects your site, names its equipment, backs its warranty and has reviews you can verify. MaxGreen Energy has completed 2,100+ installations over 9+ years, is enlisted by PPIB as an AEDB Category C-2 installer and licensed by the Pakistan Engineering Council (Category C4), and holds a 5.0 rating from 44 Google reviews. We encourage you to check any company, including us, against the same list.",
  },
  {
    question: "How can I check that a solar installer in Pakistan is genuine?",
    answer:
      "Ask for certificate numbers and cross-check them against the official certified-installer lists, ask to see completed projects like yours, and read the Google reviews yourself. Be wary of any quote that gives no brand or model names, asks for the full payment upfront or skips the site visit.",
  },
  {
    question: "Does a solar company handle net metering for me?",
    answer:
      "A good one should: it prepares and submits the application to your electricity company (K-Electric in Karachi, LESCO in Lahore, IESCO in Islamabad and Rawalpindi) and tells you which rules apply. Net metering rules changed in 2026, so ask how your export will be credited before you sign. MaxGreen prepares and submits the application for its customers in all three cities, to K-Electric, LESCO or IESCO.",
  },
  {
    question: "Can I finance a solar system in Pakistan?",
    answer:
      "Yes. Solar financing is arranged through banks, so the terms, eligibility and approval are set by the bank. Ask us about financing during your free site assessment and we will tell you what applies to your system size.",
  },
  {
    question: "Is the cheapest solar quote the best one?",
    answer:
      "Rarely. A low price often means unbranded equipment, weak mounting structures or no after-sales support, which costs more once something fails. Compare quotes on equipment models, warranty terms, scope of work and after-sales support, not just the total.",
  },
  {
    question: "Which cities does MaxGreen Energy serve?",
    answer:
      "MaxGreen serves Karachi, Lahore and Islamabad. We have offices in DHA Phase 6, Karachi and DHA Phase 6, Lahore, and we offer a free site assessment and custom system design.",
  },
  {
    question: "What kinds of solar systems does MaxGreen install?",
    answer:
      "Residential, commercial and industrial systems, on-grid, hybrid and off-grid, plus solar geysers. Our listed projects range from 10 kW community and school systems to a 1 MW industrial plant.",
  },
];

export default function BestSolarCompanyPakistanPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.maxgreenenergy.com.pk/" },
              { "@type": "ListItem", position: 2, name: "Best Solar Company in Pakistan", item: "https://www.maxgreenenergy.com.pk/best-solar-company-in-pakistan" },
            ],
          }),
        }}
      />
      <Navbar />
      <PageHero
        breadcrumb="Best Solar Company in Pakistan"
        title="How to Choose the Best Solar Company in Pakistan"
        subtitle="Seven checks that separate a reliable solar installer from a risky one, and how MaxGreen Energy measures up."
        bgImage="/images/solar/about-us.jpeg"
        bgImageAlt="MaxGreen Energy solar installation in Pakistan"
      />

      {/* Direct answer */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6">Who is the best solar company in Pakistan?</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-5">
            No official ranking exists, and lists that crown a winner are usually written by the companies on them. The best solar company for you is the one that is certified, inspects your property, names its equipment, handles your net metering application, backs its warranty and has customer reviews you can read for yourself.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            MaxGreen Energy is a Pakistani solar company with 9+ years of experience, 2,100+ completed installations and a {GOOGLE_RATING} rating from {GOOGLE_REVIEW_COUNT} Google reviews. Use the checklist below on us and on every other quote you receive.
          </p>
        </div>
      </section>

      {/* Evidence */}
      <section className="py-14 bg-green-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {evidence.map((e) => (
            <div key={e.label}>
              <div className="text-3xl sm:text-4xl font-extrabold text-white">{e.stat}</div>
              <div className="text-green-300 text-sm mt-2">{e.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Checklist */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-green-600 font-bold text-sm tracking-widest uppercase mb-3">The checklist</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5">7 Checks Before You Hire a Solar Company</h2>
          </div>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm text-left">
              <caption className="sr-only">Seven checks for choosing a solar company in Pakistan, what to ask and how to verify</caption>
              <thead className="bg-green-950 text-white">
                <tr>
                  <th scope="col" className="px-5 py-3 font-bold">Check</th>
                  <th scope="col" className="px-5 py-3 font-bold">What to ask</th>
                  <th scope="col" className="px-5 py-3 font-bold">How to verify</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {checks.map((c, i) => (
                  <tr key={c.check} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <th scope="row" className="px-5 py-4 font-semibold text-gray-900 align-top">{c.check}</th>
                    <td className="px-5 py-4 text-gray-700 align-top">{c.ask}</td>
                    <td className="px-5 py-4 text-gray-600 align-top">{c.verify}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-sm mt-4">
            Read our longer guides for your city:{" "}
            <Link href="/blogs/how-to-choose-a-solar-company-in-karachi/" className="text-green-600 font-semibold underline">Karachi</Link>,{" "}
            <Link href="/blogs/how-to-choose-a-solar-company-in-lahore/" className="text-green-600 font-semibold underline">Lahore</Link> and{" "}
            <Link href="/blogs/how-to-choose-a-solar-company-in-islamabad/" className="text-green-600 font-semibold underline">Islamabad</Link>.
          </p>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-green-600 font-bold text-sm tracking-widest uppercase mb-3">Certified</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5">MaxGreen&apos;s Certifications</h2>
            <p className="text-gray-500 text-lg max-w-3xl mx-auto">
              Check number one on the list is certification, so here are ours, with the certificate numbers you can verify.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {credentials.map((c) => (
              <div key={c.title} className="rounded-2xl border border-gray-100 p-8 shadow-sm">
                <h3 className="font-extrabold text-gray-900 text-lg mb-3">{c.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">{c.detail}</p>
                <p className="text-gray-500 text-sm font-semibold">{c.ref}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How MaxGreen measures up */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-8 text-center">How MaxGreen Measures Up</h2>
          <ul className="space-y-4">
            {[
              "Track record: 2,100+ installations over 9+ years, with Karachi projects listed from 10 kW to 1 MW on our projects page.",
              "Certified: PPIB-enlisted AEDB Category C-2 installer (up to 500 kW, Islamabad, Punjab and Sindh) and a Pakistan Engineering Council C4 licence holder, with certificate numbers above.",
              "Net metering: we prepare and submit your application to K-Electric, LESCO or IESCO, and explain which net metering rules apply to your system.",
              "Site visit first: we offer a free site assessment and custom system design before you receive a quotation.",
              "After-sales: 2 years of after-sales service.",
              `Reviews: ${GOOGLE_RATING} out of 5 from ${GOOGLE_REVIEW_COUNT} Google reviews, which you can read in full on our Google Business Profile.`,
              "Local offices: DHA Phase 6 in Karachi and DHA Phase 6 in Lahore, serving Islamabad as well.",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-gray-700">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="text-center mt-8">
            <Link href="/projects/" className="text-green-600 font-bold hover:text-green-700">See our completed projects →</Link>
          </p>
        </div>
      </section>

      <GoogleReviews />

      {/* City and service hubs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-green-600 font-bold text-sm tracking-widest uppercase mb-3">Where and what</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5">MaxGreen by City and by Service</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {hubs.map((h) => (
              <Link key={h.href} href={h.href} className="block rounded-2xl border border-gray-100 p-6 hover:shadow-xl transition-all">
                <h3 className="font-extrabold text-gray-900 text-base mb-2">{h.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{h.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiloGuides
        siloKey="pakistan"
        label="Solar guides"
        heading="Guides to Going Solar in Pakistan"
        intro="Net metering, inverters, geysers and how to compare companies, written by the MaxGreen team."
      />

      <FAQ items={faqs} />

      <section className="py-20 bg-green-950">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-5">Compare Us Against the Checklist</h2>
          <p className="text-green-300 text-lg mb-8">Book a free site assessment and judge the proposal on the seven checks above.</p>
          <Link href="/contact-us/" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-full transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
            Get a Free Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
