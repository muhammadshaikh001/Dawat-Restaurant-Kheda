import { Leaf, MapPin } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

export default function About() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section id="about" style={{ backgroundColor: "#1A1A1A", color: "#F5F0E8" }} className="py-20 md:py-28">
      <div
        ref={reveal}
        className="mx-auto max-w-7xl px-4 md:px-8 grid md:grid-cols-2 gap-10 md:gap-16 items-center"
      >
        <div className="reveal relative order-2 md:order-1">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] md:aspect-[4/5]" style={{ boxShadow: "0 25px 60px rgba(0,0,0,0.6), 0 0 30px rgba(201,168,76,0.1)" }}>
            <img
              src="/images/chef-grill.jpg"
              alt="Chef grilling tandoori skewers over open flame at Dawat Restaurant"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="hidden md:flex absolute -bottom-8 -right-8 rounded-2xl shadow-xl px-6 py-5 max-w-[220px] items-start gap-3"
            style={{ backgroundColor: "#252525", border: "1px solid rgba(201,168,76,0.25)", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
            <MapPin size={22} className="shrink-0 mt-0.5" style={{ color: "#C9A84C" }} />
            <p className="text-sm font-semibold leading-snug" style={{ color: "#F5F0E8" }}>
              Easy to find near the Coca-Cola landmark, Kajipura
            </p>
          </div>
        </div>

        <div className="reveal order-1 md:order-2">
          <span className="inline-flex items-center gap-2 font-bold text-sm uppercase tracking-wider mb-3" style={{ color: "#C9A84C" }}>
            <Leaf size={16} /> Our Story
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-[2.6rem] leading-tight mb-5" style={{ color: "#F5F0E8" }}>
            A Down-to-Earth Kitchen Built Around Bold Flavour
          </h2>
          <p className="text-base md:text-lg leading-relaxed mb-4" style={{ color: "rgba(245,240,232,0.7)" }}>
            Dawat Restaurant has been serving Kajipura with hearty
            non-vegetarian food and an easy-going outdoor dining atmosphere.
            From smoky tandoori platters to crispy fried fish, our kitchen
            focuses on bold, home-style flavours meant to be shared.
          </p>
          <p className="text-base md:text-lg leading-relaxed mb-8" style={{ color: "rgba(245,240,232,0.7)" }}>
            With open-air seating, full parking, and dine-in, drive-through
            and delivery options, we&apos;ve built a space where the food
            does the talking — the way a good <em>dawat</em> (feast) should
            feel.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl px-5 py-4" style={{ backgroundColor: "#252525", border: "1px solid rgba(201,168,76,0.2)" }}>
              <p className="font-heading font-bold text-2xl" style={{ color: "#C9A84C" }}>
                4.3★
              </p>
              <p className="text-sm" style={{ color: "rgba(245,240,232,0.6)" }}>Google rating, 3,556 reviews</p>
            </div>
            <div className="rounded-xl px-5 py-4" style={{ backgroundColor: "#252525", border: "1px solid rgba(201,168,76,0.2)" }}>
              <p className="font-heading font-bold text-2xl" style={{ color: "#C9A84C" }}>
                1 AM
              </p>
              <p className="text-sm" style={{ color: "rgba(245,240,232,0.6)" }}>Open late, most nights</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
