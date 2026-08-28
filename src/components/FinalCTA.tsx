import { Phone, MessageCircle } from "lucide-react";
import { business } from "../data/business";
import { useReveal } from "../hooks/useReveal";

export default function FinalCTA() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section
      className="relative py-20 md:py-24 overflow-hidden"
      style={{ backgroundColor: "#0D0D0D", borderTop: "1px solid rgba(201,168,76,0.2)" }}
    >
      {/* Gold glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 120%, rgba(201,168,76,0.12) 0%, transparent 65%)",
        }}
      />
      <div ref={reveal} className="reveal relative mx-auto max-w-3xl px-4 md:px-8 text-center">
        {/* Gold divider top */}
        <div className="w-16 h-0.5 mx-auto mb-8 rounded-full" style={{ backgroundColor: "#C9A84C", opacity: 0.6 }} />

        <h2
          className="font-heading font-bold text-3xl md:text-[2.6rem] leading-tight mb-4"
          style={{ color: "#F5F0E8" }}
        >
          Hungry for Tandoori, Seafood &amp; Good Company?
        </h2>
        <p
          className="text-base md:text-lg mb-9 max-w-xl mx-auto"
          style={{ color: "rgba(245,240,232,0.7)" }}
        >
          Visit us today or call ahead — we&apos;ll have a table ready under
          the open sky.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={business.phoneHref}
            className="flex items-center gap-2 rounded-full font-bold px-7 py-3.5 hover:-translate-y-0.5 transition-all"
            style={{
              backgroundColor: "#C9A84C",
              color: "#0D0D0D",
              boxShadow: "0 6px 24px rgba(201,168,76,0.35)",
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#A8892E")}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#C9A84C")}
          >
            <Phone size={18} /> Call {business.phoneDisplay}
          </a>
          <a
            href={business.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full font-bold px-7 py-3.5 hover:-translate-y-0.5 transition-all"
            style={{
              backgroundColor: "rgba(201,168,76,0.1)",
              color: "#C9A84C",
              border: "2px solid rgba(201,168,76,0.4)",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = "rgba(201,168,76,0.2)";
              e.currentTarget.style.borderColor = "#C9A84C";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = "rgba(201,168,76,0.1)";
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)";
            }}
          >
            <MessageCircle size={18} /> WhatsApp Us
          </a>
        </div>

        {/* Gold divider bottom */}
        <div className="w-16 h-0.5 mx-auto mt-8 rounded-full" style={{ backgroundColor: "#C9A84C", opacity: 0.6 }} />
      </div>
    </section>
  );
}
