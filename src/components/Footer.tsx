import { Phone, MapPin, Clock } from "lucide-react";
import { business } from "../data/business";

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.5-3H13.5V8.5c0-.9.25-1.5 1.55-1.5H16.5V4.3C16.2 4.26 15.2 4.17 14 4.17c-2.4 0-4 1.46-4 4.15V10.5H7.5v3H10V21h3.5z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#0A0A0A', borderTop: '1px solid rgba(201,168,76,0.2)', color: 'rgba(245,240,232,0.75)' }} className="pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 md:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div>
          <a href="#home" className="flex items-center gap-3 mb-4">
            <img
              src="/images/logo.png"
              alt="Dawat Restaurant"
              className="h-14 w-14 object-contain rounded-full"
              style={{ filter: 'drop-shadow(0 0 8px rgba(201,168,76,0.5))' }}
            />
            <span className="leading-tight">
              <span className="block font-heading font-bold text-lg" style={{ color: '#C9A84C' }}>
                Dawat Restaurant
              </span>
              <span className="block text-xs" style={{ color: 'rgba(245,240,232,0.45)' }}>{business.nameLocal}</span>
            </span>
          </a>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,240,232,0.55)' }}>
            Outdoor seating, tandoori BBQ and seafood specialties in Kajipura,
            Gujarat.
          </p>
          <div className="flex items-center gap-3 mt-5">
            <a href="#" aria-label="Facebook (placeholder)" className="flex h-9 w-9 items-center justify-center rounded-full transition-colors" style={{ backgroundColor: 'rgba(201,168,76,0.1)', color: 'rgba(245,240,232,0.7)' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#C9A84C'; e.currentTarget.style.color = '#0D0D0D'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'rgba(201,168,76,0.1)'; e.currentTarget.style.color = 'rgba(245,240,232,0.7)'; }}>
              <FacebookIcon />
            </a>
            <a href="#" aria-label="Instagram (placeholder)" className="flex h-9 w-9 items-center justify-center rounded-full transition-colors" style={{ backgroundColor: 'rgba(201,168,76,0.1)', color: 'rgba(245,240,232,0.7)' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#C9A84C'; e.currentTarget.style.color = '#0D0D0D'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'rgba(201,168,76,0.1)'; e.currentTarget.style.color = 'rgba(245,240,232,0.7)'; }}>
              <InstagramIcon />
            </a>
          </div>
        </div>


        <div>
          <h4 className="font-heading font-bold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-gold transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-white mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
              <span>{business.address}</span>
            </li>
            <li>
              <a href={business.phoneHref} className="flex gap-2.5 hover:text-gold transition-colors">
                <Phone size={16} className="text-gold shrink-0" />
                {business.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Clock size={16} className="text-gold shrink-0 mt-0.5" />
              <span>{business.hours}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-white mb-4">Services</h4>
          <ul className="space-y-2.5 text-sm">
            {business.services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/40">
        <p>© {new Date().getFullYear()} Dawat Restaurant. All rights reserved.</p>
        <p>
          Demo website · Content, photos and details are editable placeholders
          pending confirmation by the business owner.
        </p>
      </div>
    </footer>
  );
}
