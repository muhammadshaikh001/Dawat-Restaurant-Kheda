import { useEffect, useRef, useState } from "react";
import { Star, UtensilsCrossed, Car, Bike, IndianRupee } from "lucide-react";
import { business } from "../data/business";
import { useReveal } from "../hooks/useReveal";

function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0);
  const started = useRef(false);
  const ref = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const step = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              setValue(Math.floor(progress * target));
              if (progress < 1) requestAnimationFrame(step);
              else setValue(target);
            };
            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);

  return { ref, value };
}

export default function TrustBar() {
  const reveal = useReveal<HTMLDivElement>();
  const reviews = useCountUp(business.reviewCount);

  const items = [
    { icon: UtensilsCrossed, label: "Dine-in" },
    { icon: Car, label: "Drive-through" },
    { icon: Bike, label: "Delivery" },
  ];

  return (
    <div ref={reveal} className="relative -mt-10 md:-mt-14 z-10">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div
          className="reveal grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-0 rounded-2xl px-6 py-6 md:py-8 md:divide-x"
          style={{
            backgroundColor: "#1E1E1E",
            border: "1px solid rgba(201,168,76,0.25)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(201,168,76,0.05)",
            divideColor: "rgba(201,168,76,0.15)",
          }}
        >
          <div className="flex flex-col items-center justify-center text-center gap-1 md:px-4">
            <div className="flex items-center gap-1" style={{ color: "#C9A84C" }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < Math.round(business.rating) ? "currentColor" : "none"}
                />
              ))}
            </div>
            <p className="font-heading font-bold text-xl" style={{ color: "#F5F0E8" }}>
              {business.rating}
              <span className="text-sm font-body font-normal" style={{ color: "rgba(245,240,232,0.5)" }}>
                {" "}/ 5
              </span>
            </p>
            <p ref={reviews.ref} className="text-xs" style={{ color: "rgba(245,240,232,0.55)" }}>
              {reviews.value.toLocaleString("en-IN")}+ reviews
            </p>
          </div>

          <div className="flex flex-col items-center justify-center text-center gap-1 md:px-4" style={{ borderLeft: "1px solid rgba(201,168,76,0.15)" }}>
            <IndianRupee size={20} style={{ color: "#C9A84C" }} />
            <p className="font-heading font-bold text-lg" style={{ color: "#F5F0E8" }}>
              {business.priceRange}
            </p>
            <p className="text-xs" style={{ color: "rgba(245,240,232,0.55)" }}>avg. cost for two</p>
          </div>

          {items.map((it) => (
            <div
              key={it.label}
              className="flex flex-col items-center justify-center text-center gap-1 md:px-4"
              style={{ borderLeft: "1px solid rgba(201,168,76,0.15)" }}
            >
              <it.icon size={20} style={{ color: "#C9A84C" }} />
              <p className="text-sm font-bold" style={{ color: "#F5F0E8" }}>{it.label}</p>
              <p className="text-xs" style={{ color: "rgba(245,240,232,0.55)" }}>available</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
