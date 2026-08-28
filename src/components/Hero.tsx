import { useEffect, useState } from "react";
import { Phone, UtensilsCrossed, Star, ChevronDown } from "lucide-react";
import { business } from "../data/business";

export default function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY * 0.35);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100vh] items-center overflow-hidden"
    >
      {/* Parallax Background Image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          overflow: "hidden",
          transform: `translateY(${offset}px)`,
          willChange: "transform",
        }}
      >
        <img
          src="/images/hero.jpg"
          alt="Outdoor dining at Dawat Restaurant with warm string lights"
          style={{
            height: "120%",
            width: "100%",
            objectFit: "cover",
            display: "block",
          }}
          fetchPriority="high"
        />
      </div>

      {/* Dark gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.35) 100%)",
        }}
      />
      {/* Radial vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)",
          pointerEvents: "none",
        }}
      />


      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 md:px-8 py-24 w-full" style={{ zIndex: 2 }}>
        <div className="max-w-2xl reveal reveal-visible">

          {/* Rating Badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs md:text-sm font-semibold mb-7"
            style={{
              backgroundColor: "rgba(201,168,76,0.15)",
              border: "1px solid rgba(201,168,76,0.4)",
              color: "#C9A84C",
              backdropFilter: "blur(8px)",
            }}
          >
            <Star size={14} fill="currentColor" />
            {business.rating} rating ·{" "}
            {business.reviewCount.toLocaleString("en-IN")}+ Google reviews
          </div>

          <h1 className="font-heading font-bold text-white leading-[1.05] text-[clamp(2.4rem,6vw,4rem)] mb-5">
            Good Food, Open Skies,
            <span
              className="block"
              style={{
                background:
                  "linear-gradient(90deg, #C9A84C, #F0D080, #C9A84C)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: "shimmer 3s linear infinite",
              }}
            >
              Real Dawat.
            </span>
          </h1>

          <p
            className="text-base md:text-lg leading-relaxed max-w-xl mb-9"
            style={{ color: "rgba(245,240,232,0.85)" }}
          >
            Outdoor seating, sizzling tandoori BBQ and fresh seafood —
            Kajipura&apos;s go-to spot for a relaxed, flavour-packed meal with
            family and friends.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={business.phoneHref}
              className="flex items-center gap-2 rounded-full font-bold px-7 py-3.5 transition-all hover:-translate-y-0.5"
              style={{
                backgroundColor: "#C9A84C",
                color: "#0D0D0D",
                boxShadow: "0 6px 24px rgba(201,168,76,0.4)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#A8892E";
                e.currentTarget.style.boxShadow =
                  "0 8px 30px rgba(201,168,76,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#C9A84C";
                e.currentTarget.style.boxShadow =
                  "0 6px 24px rgba(201,168,76,0.4)";
              }}
            >
              <Phone size={18} />
              Call to Reserve
            </a>
            <a
              href="#menu"
              className="flex items-center gap-2 rounded-full font-bold px-7 py-3.5 transition-all hover:-translate-y-0.5"
              style={{
                backgroundColor: "rgba(201,168,76,0.12)",
                color: "#C9A84C",
                border: "2px solid rgba(201,168,76,0.5)",
                backdropFilter: "blur(8px)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  "rgba(201,168,76,0.22)";
                e.currentTarget.style.borderColor = "#C9A84C";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  "rgba(201,168,76,0.12)";
                e.currentTarget.style.borderColor = "rgba(201,168,76,0.5)";
              }}
            >
              <UtensilsCrossed size={18} />
              View Our Menu
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce" style={{ zIndex: 2 }}>
        <span
          className="text-xs font-semibold tracking-widest uppercase"
          style={{ color: "rgba(201,168,76,0.7)" }}
        >
          Scroll
        </span>
        <ChevronDown size={20} style={{ color: "#C9A84C" }} />
      </div>

      {/* Bottom fade to dark */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24"
        style={{
          background: "linear-gradient(to top, #111111, transparent)",
          zIndex: 2,
        }}
      />

    </section>
  );
}
