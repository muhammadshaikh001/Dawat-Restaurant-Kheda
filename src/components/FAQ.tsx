import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { faqs } from "../data/business";
import { useReveal } from "../hooks/useReveal";

export default function FAQ() {
  const reveal = useReveal<HTMLDivElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" style={{ backgroundColor: "#1A1A1A", color: "#F5F0E8" }} className="py-20 md:py-28">
      <div ref={reveal} className="mx-auto max-w-3xl px-4 md:px-8">
        <div className="reveal text-center mb-12">
          <span className="inline-flex items-center gap-2 font-bold text-sm uppercase tracking-wider mb-3" style={{ color: "#C9A84C" }}>
            <HelpCircle size={16} /> FAQ
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-[2.6rem] leading-tight" style={{ color: "#F5F0E8" }}>
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.question}
                style={{
                  transitionDelay: `${i * 50}ms`,
                  backgroundColor: "#242424",
                  border: `1px solid ${isOpen ? "rgba(201,168,76,0.4)" : "rgba(201,168,76,0.12)"}`,
                  transition: "border-color 0.2s",
                }}
                className="reveal rounded-xl overflow-hidden"
              >
                <button
                  className="w-full flex items-center justify-between gap-4 text-left px-5 md:px-6 py-4 md:py-5 font-heading font-semibold"
                  style={{ color: "#F5F0E8" }}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={20}
                    style={{ color: "#C9A84C", flexShrink: 0 }}
                    className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className="px-5 md:px-6 pb-5 text-sm md:text-base leading-relaxed"
                      style={{ color: "rgba(245,240,232,0.65)" }}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
