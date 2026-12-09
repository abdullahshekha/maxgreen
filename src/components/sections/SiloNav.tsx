import Link from "next/link";
import { getSiloForSlug, getSiloSpokes } from "@/lib/silos";

// Spoke → pillar and siblings. Renders nothing for posts that are not in a silo.
export default function SiloNav({ slug }: { slug: string }) {
  const silo = getSiloForSlug(slug);
  if (!silo) return null;
  const siblings = getSiloSpokes(silo.key)
    .filter((s) => s.slug !== slug)
    .slice(0, 4);
  return (
    <aside className="my-10 rounded-2xl border border-green-100 bg-green-50 p-6">
      <p className="text-xs font-bold uppercase tracking-widest text-green-700 mb-2">Part of our guide</p>
      <Link href={silo.pillarHref} className="text-lg font-extrabold text-gray-900 hover:text-green-700 underline underline-offset-4">
        {silo.pillarTitle}
      </Link>
      <p className="text-sm text-gray-600 mt-2 mb-4">More on this topic:</p>
      <ul className="space-y-2">
        {siblings.map((s) => (
          <li key={s.slug}>
            <Link href={s.href} className="text-sm font-semibold text-green-700 hover:text-green-800">
              {s.title} &rarr;
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
