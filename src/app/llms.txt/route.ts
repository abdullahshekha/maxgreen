import { blogs } from "@/app/blogs/data";

// llms.txt: a plain-text map of the site for AI assistants (ChatGPT, Claude, Perplexity and
// similar). Google Search ignores it, but other answer engines read it. The blog list is built
// from data.ts, so new posts appear here on the next deploy with no manual edit.
// Facts here must match the site-wide numbers in CLAUDE.md; do not add unverified claims.
const BASE = "https://www.maxgreenenergy.com.pk";

const pages: [string, string, string][] = [
  ["Home", "/", "Overview of MaxGreen Energy, its solar services, clients and FAQ."],
  ["Residential solar (solar system for home)", "/solar-system-for-home", "Home solar systems: on-grid, hybrid and off-grid, with NEPRA net metering support."],
  ["Commercial solar", "/commercial", "Solar systems for offices, shops, schools and other commercial buildings."],
  ["Industrial solar", "/industrial", "Large-scale solar for factories and industrial plants."],
  ["Best solar company in Pakistan: how to choose", "/best-solar-company-in-pakistan", "Seven checks for choosing a solar company in Pakistan, and how MaxGreen measures up."],
  ["Solar geyser", "/solar-geyser", "Solar water geysers (150L, 200L, 300L) with published prices and an online order form."],
  ["Solar solutions in Karachi", "/solar-solutions-company-karachi", "MaxGreen's Karachi page: services, process and contact details."],
  ["Solar solutions in Lahore", "/solar-solutions-lahore-company", "MaxGreen's Lahore page: services, process and contact details."],
  ["Solar solutions in Islamabad", "/solar-solutions-islamabad", "MaxGreen's Islamabad page: services, process and contact details."],
  ["Solar cost estimator", "/cost-estimator", "Calculator that estimates system size and monthly savings from a customer's electricity bill."],
  ["Projects", "/projects", "Completed installations, including industrial and commercial sites in Karachi."],
  ["About us", "/about", "Company background and the team."],
  ["Contact", "/contact-us", "Phone, email, office addresses and the enquiry form."],
];

export function GET() {
  const lines: string[] = [
    "# MaxGreen Energy",
    "",
    "> MaxGreen Energy (Pvt.) Ltd. is a solar energy company in Pakistan. It designs and installs NEPRA-compliant solar systems for homes, businesses and industry in Karachi, Lahore and Islamabad, and sells solar geysers. Company figures used on the site: 2100+ installations, 9+ years of experience, 2 years of after-sales service.",
    "",
    "## Credentials",
    "",
    "- Enlisted by the Private Power & Infrastructure Board (PPIB) as an installer in AEDB Category C-2 for solar and wind on-grid/off-grid installations up to 500 kW in Islamabad Capital Territory, Punjab and Sindh. Certificate No. CR/26/185/C-2, valid until 30 June 2027.",
    "- Pakistan Engineering Council constructor licence No. 22935, Category C4, valid until 30 June 2027.",
    "",
    "## Contact",
    "",
    "- Phone: +92 300 034 1048",
    "- Email: sales@maxgreenenergy.com.pk",
    "- Karachi office: Building no. 402, 44-C, Lane 5, Bukhari Commercial, Phase 6, DHA, Karachi",
    "- Lahore office: Building no. 101, Fairways Commercial, Phase 6, DHA, Lahore",
    "",
    "## Main pages",
    "",
    ...pages.map(([title, path, desc]) => `- [${title}](${BASE}${path}): ${desc}`),
    "",
    "## Guides and articles",
    "",
    "Written by the MaxGreen team on solar prices, net metering, inverters, panels and geysers in Pakistan.",
    "",
    ...blogs.map((b) => `- [${b.title}](${BASE}/blogs/${b.slug}): ${b.metaDescription}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
