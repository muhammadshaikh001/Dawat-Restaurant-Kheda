import { Quote, Star, ExternalLink } from "lucide-react";
import { reviewHighlights, business } from "../data/business";
import { useReveal } from "../hooks/useReveal";

export default function Reviews() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section id="reviews" className="py-20 md:py-28 bg-charcoal text-ivory relative overflow-hidden">
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-maroon/30 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div ref={reveal} className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="reveal text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 text-gold font-bold text-sm uppercase tracking-wider mb-3">
            <Star size={16} fill="currentColor" /> What Kajipura Is Saying
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-[2.6rem] leading-tight mb-4">
            {business.rating} Stars from {business.reviewCount.toLocaleString("en-IN")}+ Diners
          </h2>
          <p className="text-ivory/70">
            Sample feedback themes reflecting our public Google reviews.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviewHighlights.map((r, i) => (
            <div
              key={i}
              style={{ transitionDelay: `${i * 60}ms` }}
              className="reveal rounded-2xl bg-ivory/5 border border-ivory/10 p-7 backdrop-blur hover:bg-ivory/10 transition-colors duration-300"
            >
              <Quote className="text-gold mb-4" size={28} />
              <p className="text-ivory/90 leading-relaxed mb-5">{r.quote}</p>
              <div className="flex items-center justify-between">
                <p className="text-sm text-ivory/60 font-semibold">
                  {r.author}
                </p>
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={13} fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal text-center mt-12">
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold text-gold hover:bg-gold hover:text-charcoal font-bold px-6 py-3 transition-all"
          >
            Read All {business.reviewCount.toLocaleString("en-IN")}+ Reviews on Google
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
