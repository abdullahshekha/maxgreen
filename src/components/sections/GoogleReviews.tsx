import { Star, Quote } from "lucide-react";

// Real Google Business Profile reviews, copied word for word from the public listing (read
// 2026-12-10). Do not paraphrase or invent entries. The score and count are a point-in-time
// snapshot: refresh GOOGLE_RATING / GOOGLE_REVIEW_COUNT here and in layout.tsx (AggregateRating)
// together when the listing changes.
export const GOOGLE_RATING = "5.0";
export const GOOGLE_REVIEW_COUNT = 44;
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/MaxGreen+Energy+(Pvt.)+Ltd./@24.7931963,67.0679557,17z";

const reviews = [
  {
    quote:
      "Got a 10/15Kw Hybrid Net-metering system installed through them. Super impressed with responsiveness and attention to detail end to end.",
    name: "Umer Khan",
    note: "Google review, Local Guide",
  },
  {
    quote:
      "We had our solar system installed in two phases, starting at 25 kW and later upgrading to around 33 kW (panels and net metering, no batteries).",
    name: "Ammar",
    note: "Google review, Local Guide",
  },
  {
    quote:
      "I recently installed a solar power system at my home, and it has been one of the best investments I've made. The system is performing excellently, providing reliable electricity while significantly reducing my monthly electricity bills.",
    name: "Hasnain Saeed",
    note: "Google review",
  },
  {
    quote:
      "From the initial consultation to the final installation, the entire process was handled professionally and efficiently.",
    name: "mustaqeem javed",
    note: "Google review",
  },
];

export default function GoogleReviews({ heading = "What MaxGreen customers say on Google" }: { heading?: string }) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-green-600 font-bold text-sm tracking-widest uppercase mb-3">
            Google Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5">{heading}</h2>
          <div className="flex items-center justify-center gap-2 text-gray-700">
            <span className="flex" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-5 h-5 fill-green-600 text-green-600" />
              ))}
            </span>
            <span className="font-bold">{GOOGLE_RATING} out of 5</span>
            <span className="text-gray-500">from {GOOGLE_REVIEW_COUNT} Google reviews</span>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((r) => (
            <figure key={r.name} className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
              <Quote className="w-6 h-6 text-green-600 mb-4" aria-hidden="true" />
              <blockquote className="text-gray-700 leading-relaxed mb-5">&ldquo;{r.quote}&rdquo;</blockquote>
              <figcaption className="text-sm">
                <span className="font-bold text-gray-900">{r.name}</span>
                <span className="text-gray-500"> · {r.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="text-center mt-8">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-green-600 font-bold hover:text-green-700"
          >
            Read all reviews on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
