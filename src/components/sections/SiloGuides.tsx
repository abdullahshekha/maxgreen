import Link from "next/link";
import { getSiloSpokes, type SiloKey } from "@/lib/silos";

// Pillar page → spokes: lists every post in the silo with its real title and description.
export default function SiloGuides({
  siloKey,
  label,
  heading,
  intro,
}: {
  siloKey: SiloKey;
  label: string;
  heading: string;
  intro?: string;
}) {
  const spokes = getSiloSpokes(siloKey);
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-green-600 font-bold text-sm tracking-widest uppercase mb-3">{label}</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5">{heading}</h2>
          {intro && <p className="text-gray-500 text-lg max-w-3xl mx-auto">{intro}</p>}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {spokes.map((g) => (
            <Link key={g.slug} href={g.href} className="block rounded-2xl border border-gray-100 p-6 hover:shadow-xl transition-all">
              <h3 className="font-extrabold text-gray-900 text-base mb-2">{g.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{g.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
