import { UtensilsCrossed, Phone } from "lucide-react";
import { menuHighlights, business } from "../data/business";
import { useReveal } from "../hooks/useReveal";

export default function Menu() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section id="menu" style={{ backgroundColor: "#111111", color: "#F5F0E8" }} className="py-20 md:py-28">
      <div ref={reveal} className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="reveal text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 font-bold text-sm uppercase tracking-wider mb-3" style={{ color: "#C9A84C" }}>
            <UtensilsCrossed size={16} /> Menu Highlights
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-[2.6rem] leading-tight mb-4" style={{ color: "#F5F0E8" }}>
            Fired Fresh, Served Generous
          </h2>
          <p className="text-base md:text-lg leading-relaxed" style={{ color: "rgba(245,240,232,0.65)" }}>
            A few of the dishes our guests keep coming back for. Full menu
            available on request — call ahead for the complete spread and
            current pricing.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {menuHighlights.map((item, i) => (
            <div
              key={item.name}
              className="reveal group rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300"
              style={{
                backgroundColor: "#1E1E1E",
                border: "1px solid rgba(201,168,76,0.15)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
                transitionDelay: `${i * 60}ms`,
              }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 12px 40px rgba(201,168,76,0.2), 0 4px 20px rgba(0,0,0,0.5)")}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.4)")}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.name} at Dawat Restaurant Kajipura`}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span
                  className="absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wide rounded-full px-3 py-1 shadow-sm"
                  style={{ backgroundColor: "#C9A84C", color: "#0D0D0D" }}
                >
                  {item.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-bold text-lg mb-1.5" style={{ color: "#F5F0E8" }}>
                  {item.name}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(245,240,232,0.6)" }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <p className="text-sm" style={{ color: "rgba(245,240,232,0.55)" }}>
            Prices typically range {business.priceRange}. Want the full menu?
          </p>
          <a
            href={business.phoneHref}
            className="flex items-center gap-2 rounded-full font-bold px-6 py-3 transition-all hover:-translate-y-0.5"
            style={{ backgroundColor: "#C9A84C", color: "#0D0D0D", boxShadow: "0 4px 15px rgba(201,168,76,0.3)" }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#A8892E")}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#C9A84C")}
          >
            <Phone size={16} />
            Ask About Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}
