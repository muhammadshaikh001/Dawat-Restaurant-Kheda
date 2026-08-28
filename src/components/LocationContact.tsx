import { useState, type FormEvent } from "react";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Navigation,
  Send,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { business } from "../data/business";
import { useReveal } from "../hooks/useReveal";

type Status = "idle" | "loading" | "success" | "error";

export default function LocationContact() {
  const reveal = useReveal<HTMLDivElement>();
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    window.setTimeout(() => {
      setStatus("success");
    }, 1200);
  };

  const inputStyle = {
    width: "100%",
    borderRadius: "0.5rem",
    border: "1px solid rgba(201,168,76,0.2)",
    backgroundColor: "#1A1A1A",
    color: "#F5F0E8",
    padding: "0.625rem 1rem",
    fontSize: "0.875rem",
    outline: "none",
  };

  return (
    <section id="contact" style={{ backgroundColor: "#111111", color: "#F5F0E8" }} className="py-20 md:py-28">
      <div ref={reveal} className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="reveal text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 font-bold text-sm uppercase tracking-wider mb-3" style={{ color: "#C9A84C" }}>
            <MapPin size={16} /> Visit Us
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-[2.6rem] leading-tight" style={{ color: "#F5F0E8" }}>
            Find Us in Kajipura
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Map + info */}
          <div
            className="reveal lg:col-span-3 rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(201,168,76,0.2)", boxShadow: "0 8px 30px rgba(0,0,0,0.5)" }}
          >
            <div className="h-72 md:h-96 w-full" style={{ backgroundColor: "#1A1A1A" }}>
              <iframe
                title="Dawat Restaurant location map"
                src={business.mapsEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div
              className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              style={{ backgroundColor: "#1A1A1A", borderTop: "1px solid rgba(201,168,76,0.15)" }}
            >
              <div className="flex items-start gap-3">
                <MapPin size={20} style={{ color: "#C9A84C" }} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold" style={{ color: "#F5F0E8" }}>{business.address}</p>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(245,240,232,0.5)" }}>Plus code: {business.plusCode}</p>
                </div>
              </div>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full font-bold px-5 py-2.5 text-sm whitespace-nowrap transition-all hover:-translate-y-0.5"
                style={{ backgroundColor: "#C9A84C", color: "#0D0D0D", boxShadow: "0 4px 12px rgba(201,168,76,0.3)" }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#A8892E")}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#C9A84C")}
              >
                <Navigation size={15} />
                Get Directions
              </a>
            </div>
          </div>

          {/* Contact form */}
          <div
            className="reveal lg:col-span-2 rounded-2xl p-6 md:p-8"
            style={{ backgroundColor: "#1A1A1A", border: "1px solid rgba(201,168,76,0.2)", boxShadow: "0 8px 30px rgba(0,0,0,0.5)" }}
          >
            <h3 className="font-heading font-bold text-xl mb-1" style={{ color: "#F5F0E8" }}>
              Send an Enquiry
            </h3>
            <p className="text-sm mb-5" style={{ color: "rgba(245,240,232,0.6)" }}>
              Group bookings, catering questions, or feedback — drop us a
              message.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-bold mb-1.5" style={{ color: "#C9A84C" }}>
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={inputStyle}
                  placeholder="Your name"
                  onFocus={e => (e.target.style.borderColor = "rgba(201,168,76,0.6)")}
                  onBlur={e => (e.target.style.borderColor = "rgba(201,168,76,0.2)")}
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-xs font-bold mb-1.5" style={{ color: "#C9A84C" }}>
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  style={inputStyle}
                  placeholder="Your phone number"
                  onFocus={e => (e.target.style.borderColor = "rgba(201,168,76,0.6)")}
                  onBlur={e => (e.target.style.borderColor = "rgba(201,168,76,0.2)")}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-bold mb-1.5" style={{ color: "#C9A84C" }}>
                  Message
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{ ...inputStyle, resize: "none" }}
                  placeholder="Table size, occasion, questions..."
                  onFocus={e => (e.target.style.borderColor = "rgba(201,168,76,0.6)")}
                  onBlur={e => (e.target.style.borderColor = "rgba(201,168,76,0.2)")}
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full flex items-center justify-center gap-2 rounded-full font-bold px-6 py-3 transition-all hover:-translate-y-0.5 disabled:opacity-70"
                style={{ backgroundColor: "#C9A84C", color: "#0D0D0D", boxShadow: "0 4px 15px rgba(201,168,76,0.3)" }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#A8892E")}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#C9A84C")}
              >
                {status === "loading" ? (
                  <><Loader2 size={18} className="animate-spin" /> Sending...</>
                ) : (
                  <><Send size={16} /> Send Enquiry</>
                )}
              </button>

              {status === "success" && (
                <p className="flex items-center gap-2 text-sm rounded-lg px-3 py-2"
                  style={{ color: "#86efac", backgroundColor: "rgba(134,239,172,0.08)", border: "1px solid rgba(134,239,172,0.2)" }}>
                  <CheckCircle2 size={16} /> Thanks! We&apos;ll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm rounded-lg px-3 py-2"
                  style={{ color: "#C9A84C", backgroundColor: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)" }}>
                  Please fill in your name and phone number.
                </p>
              )}
            </form>

            <div className="mt-6 pt-6 space-y-3" style={{ borderTop: "1px solid rgba(201,168,76,0.15)" }}>
              <a href={business.phoneHref}
                className="flex items-center gap-3 text-sm font-semibold transition-colors"
                style={{ color: "rgba(245,240,232,0.8)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(245,240,232,0.8)")}>
                <Phone size={16} style={{ color: "#C9A84C" }} /> {business.phoneDisplay}
              </a>
              <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm font-semibold transition-colors"
                style={{ color: "rgba(245,240,232,0.8)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(245,240,232,0.8)")}>
                <MessageCircle size={16} style={{ color: "#C9A84C" }} /> Chat on WhatsApp
              </a>
              <p className="flex items-center gap-3 text-sm" style={{ color: "rgba(245,240,232,0.55)" }}>
                <Clock size={16} style={{ color: "#C9A84C" }} /> {business.hours}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
