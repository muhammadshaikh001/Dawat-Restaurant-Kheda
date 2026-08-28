import { Phone, Clock } from "lucide-react";
import { business } from "../data/business";

export default function AnnouncementBar() {
  return (
    <div
      className="hidden sm:block text-xs md:text-sm"
      style={{
        backgroundColor: '#0A0A0A',
        borderBottom: '1px solid rgba(201,168,76,0.25)',
        color: 'rgba(245,240,232,0.8)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8 py-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Clock size={14} style={{ color: '#C9A84C' }} className="shrink-0" />
          <span>
            Open Today · {business.hours.replace("Open daily · ", "")}
          </span>
        </div>
        <a
          href={business.phoneHref}
          className="flex items-center gap-2 transition-colors"
          style={{ color: 'rgba(245,240,232,0.8)' }}
          onMouseEnter={e => (e.currentTarget.style.color = '#C9A84C')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.8)')}
        >
          <Phone size={14} style={{ color: '#C9A84C' }} className="shrink-0" />
          <span>{business.phoneDisplay}</span>
        </a>
      </div>
    </div>

  );
}
