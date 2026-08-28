import type { ElementType } from "react";
import { TreePine, Flame, Truck, Clock, Sparkles } from "lucide-react";
import { whyChooseUs } from "../data/business";
import { useReveal } from "../hooks/useReveal";

const icons: Record<string, ElementType> = {
  TreePine,
  Flame,
  Truck,
  Clock,
};

export default function WhyChooseUs() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section style={{ backgroundColor: "#1A1A1A", color: "#F5F0E8" }} className="py-20 md:py-28">
      <div ref={reveal} className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="reveal text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 font-bold text-sm uppercase tracking-wider mb-3" style={{ color: "#C9A84C" }}>
            <Sparkles size={16} /> Why Choose Dawat
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-[2.6rem] leading-tight" style={{ color: "#F5F0E8" }}>
            What Keeps Kajipura Coming Back
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[item.icon] ?? Sparkles;
            return (
              <div
                key={item.title}
                style={{
                  transitionDelay: `${i * 60}ms`,
                  backgroundColor: "#242424",
                  border: "1px solid rgba(201,168,76,0.15)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                }}
                className="reveal group rounded-2xl p-7 hover:-translate-y-1.5 transition-all duration-300"
                onMouseEnter={e => {
                  (e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)");
                  (e.currentTarget.style.boxShadow = "0 12px 35px rgba(201,168,76,0.12), 0 4px 20px rgba(0,0,0,0.4)");
                }}
                onMouseLeave={e => {
                  (e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)");
                  (e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.3)");
                }}
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-full mb-5 transition-colors duration-300"
                  style={{ backgroundColor: "rgba(201,168,76,0.12)", color: "#C9A84C" }}
                >
                  <Icon size={26} />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2" style={{ color: "#F5F0E8" }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(245,240,232,0.6)" }}>
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
