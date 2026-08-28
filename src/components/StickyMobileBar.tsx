import { Phone, MessageCircle, Navigation } from "lucide-react";
import { business } from "../data/business";

export default function StickyMobileBar() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-charcoal/10 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] grid grid-cols-3">
      <a
        href={business.phoneHref}
        className="flex flex-col items-center justify-center gap-0.5 py-3 text-maroon font-bold text-xs active:bg-cream transition-colors"
      >
        <Phone size={20} />
        Call
      </a>
      <a
        href={business.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-0.5 py-3 text-white bg-green-600 active:bg-green-700 font-bold text-xs transition-colors"
      >
        <MessageCircle size={20} />
        WhatsApp
      </a>
      <a
        href={business.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-0.5 py-3 text-gold-dark font-bold text-xs active:bg-cream transition-colors"
      >
        <Navigation size={20} />
        Directions
      </a>
    </div>
  );
}
