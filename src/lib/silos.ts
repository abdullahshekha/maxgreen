import { blogs } from "@/app/blogs/data";

// Topic silos for the two "best solar company" head terms. Each silo has one pillar page and a
// set of spoke posts. Rules that keep the silo clean:
//   - the pillar links down to every spoke (see SiloGuides on the pillar pages);
//   - every spoke links up to its pillar and across to a few siblings (see SiloNav in the blog template);
//   - a post belongs to ONE silo only, so link equity and topical signals are not split;
//   - titles and descriptions are read from blogs/data.ts, never retyped here.
// Add a post to a silo by adding its slug below. A slug that is not in data.ts fails the build.

export type SiloKey = "karachi" | "pakistan";

export interface Silo {
  key: SiloKey;
  pillarHref: string;
  pillarTitle: string;
  spokes: string[];
}

export const SILOS: Record<SiloKey, Silo> = {
  karachi: {
    key: "karachi",
    pillarHref: "/solar-solutions-company-karachi/",
    pillarTitle: "Best Solar Company in Karachi",
    spokes: [
      "how-to-choose-a-solar-company-in-karachi",
      "top-10-solar-companies-in-karachi",
      "net-metering-in-karachi-k-electric-process-and-2026-rules",
      "solar-panels-in-karachi-humidity-salt-air-and-dust",
      "commercial-solar-in-karachi-offices-factories-warehouses-hospitals",
      "top-10-solar-panels-in-karachi",
      "avoiding-peak-hour-electricity-charges-during-extreme-weather-in-karachi",
      "3kw-solar-system-prices-karachi",
      "10-kw-solar-system-price-in-karachi-2026-guide",
      "20-kw-solar-system-price-in-karachi-city",
      "solar-geysers-in-karachi",
      "solar-panel-installation-in-karachi-step-by-step",
      "solar-for-bungalows-apartments-karachi-dha-clifton-gulshan",
    ],
  },
  pakistan: {
    key: "pakistan",
    pillarHref: "/best-solar-company-in-pakistan/",
    pillarTitle: "Best Solar Company in Pakistan",
    spokes: [
      "net-metering-pakistan",
      "understanding-net-metering-how-it-works-and-why-it-matters",
      "top-10-solar-inverters-pakistan",
      "on-grid-solar-inverters-goodwe-vs-sungrow-inverters",
      "top-10-advantages-of-solar-energy-in-pakistan",
      "how-to-choose-a-solar-company-in-lahore",
      "how-to-choose-a-solar-company-in-islamabad",
      "top-10-solar-companies-in-lahore-pakistan",
      "net-metering-in-lahore-lesco-process-and-2026-rules",
      "net-metering-in-islamabad-rawalpindi-iesco-process-and-2026-rules",
      "solar-geyser-price-in-pakistan",
      "how-many-kw-solar-system-do-i-need-pakistan",
      "why-on-grid-solar-stops-during-power-cut-pakistan",
      "solar-panel-inverter-warranties-explained-pakistan",
      "how-to-compare-solar-quotes-pakistan-checklist",
      "how-long-do-solar-panels-inverters-batteries-last-pakistan",
      "is-your-roof-ready-for-solar-space-shade-direction-strength",
      "nepra-prosumer-regulations-2026-explained-net-billing",
      "net-metering-application-timeline-pakistan-working-days",
      "existing-net-metering-agreement-2026-rules-what-changes",
      "solar-geyser-200-litre-price-pakistan",
      "solar-geyser-islamabad-rawalpindi-cold-winters",
      "mono-perc-vs-topcon-n-type-solar-panels-pakistan",
      "how-to-size-solar-battery-for-load-shedding-pakistan",
      "solar-system-for-shops-and-small-offices-pakistan",
    ],
  },
};

export interface SiloLink {
  slug: string;
  title: string;
  description: string;
  href: string;
}

export function getSiloSpokes(key: SiloKey): SiloLink[] {
  return SILOS[key].spokes.map((slug) => {
    const b = blogs.find((x) => x.slug === slug);
    if (!b) throw new Error(`silos.ts: slug "${slug}" is not in blogs/data.ts`);
    return { slug, title: b.title, description: b.metaDescription, href: `/blogs/${slug}/` };
  });
}

export function getSiloForSlug(slug: string): Silo | null {
  return Object.values(SILOS).find((s) => s.spokes.includes(slug)) ?? null;
}
