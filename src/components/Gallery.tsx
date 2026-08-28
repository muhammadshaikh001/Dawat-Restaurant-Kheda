import { useState } from "react";
import { Camera, X } from "lucide-react";
import { galleryImages } from "../data/business";
import { useReveal } from "../hooks/useReveal";

export default function Gallery() {
  const reveal = useReveal<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" style={{ backgroundColor: "#111111", color: "#F5F0E8" }} className="py-20 md:py-28">
      <div ref={reveal} className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="reveal text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 font-bold text-sm uppercase tracking-wider mb-3" style={{ color: "#C9A84C" }}>
            <Camera size={16} /> Gallery
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-[2.6rem] leading-tight" style={{ color: "#F5F0E8" }}>
            A Taste of the Atmosphere
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[200px] gap-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <button
              key={img.src + i}
              onClick={() => setActive(i)}
              style={{ transitionDelay: `${(i % 4) * 60}ms` }}
              className={`reveal group relative overflow-hidden rounded-xl focus:outline-none ${
                img.tall ? "row-span-2 col-span-2 md:col-span-1" : ""
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div
                className="absolute inset-0 transition-colors duration-300"
                style={{ backgroundColor: "rgba(0,0,0,0)" }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = "rgba(201,168,76,0.1)")}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = "rgba(0,0,0,0)")}
              />
              {/* Gold border on hover overlay */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ border: "2px solid rgba(201,168,76,0.5)" }} />
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-10"
          style={{ backgroundColor: "rgba(0,0,0,0.92)" }}
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute top-5 right-5 transition-colors"
            style={{ color: "rgba(245,240,232,0.8)" }}
            onClick={() => setActive(null)}
            aria-label="Close gallery image"
            onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(245,240,232,0.8)")}
          >
            <X size={32} />
          </button>
          <img
            src={galleryImages[active].src}
            alt={galleryImages[active].alt}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
            style={{ boxShadow: "0 0 60px rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.2)" }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
