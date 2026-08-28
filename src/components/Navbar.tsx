import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { business } from "../data/business";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-2 shadow-lg shadow-black/50"
          : "py-3 md:py-4"
      }`}
      style={{
        backgroundColor: scrolled ? 'rgba(10,10,10,0.97)' : 'rgba(10,10,10,0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid rgba(201,168,76,0.3)' : '1px solid rgba(201,168,76,0.1)',
      }}
    >
      <nav className="mx-auto max-w-7xl px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <img
            src="/images/logo.png"
            alt="Dawat Restaurant Logo"
            className="h-12 w-12 md:h-14 md:w-14 object-contain rounded-full transition-transform duration-300 group-hover:scale-105"
            style={{ filter: 'drop-shadow(0 0 8px rgba(201,168,76,0.4))' }}
          />
          <span className="leading-tight">
            <span
              className="block font-heading font-bold text-lg md:text-xl tracking-tight"
              style={{ color: '#C9A84C' }}
            >
              Dawat Restaurant
            </span>
            <span className="block text-[11px] md:text-xs -mt-0.5" style={{ color: '#8A8070' }}>
              {business.nameLocal}
            </span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-7 font-semibold text-sm" style={{ color: '#F5F0E8' }}>
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative py-1 transition-colors hover:text-yellow-400 after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-0 after:transition-all hover:after:w-full"
                style={{ '--tw-after-bg': '#C9A84C' } as React.CSSProperties}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={business.phoneHref}
            className="flex items-center gap-2 rounded-full text-sm font-bold px-5 py-2.5 transition-all hover:-translate-y-0.5 hover:shadow-lg"
            style={{
              backgroundColor: '#C9A84C',
              color: '#0D0D0D',
              boxShadow: '0 4px 15px rgba(201,168,76,0.3)',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#A8892E')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#C9A84C')}
          >
            <Phone size={16} />
            Call Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full transition-colors"
          style={{ color: '#C9A84C', backgroundColor: 'rgba(201,168,76,0.1)' }}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-0 top-[64px] z-40 transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ backgroundColor: '#0D0D0D', borderTop: '1px solid rgba(201,168,76,0.2)' }}
      >
        <ul className="flex flex-col gap-1 p-6 font-heading text-2xl font-semibold" style={{ color: '#F5F0E8' }}>
          {links.map((l, i) => (
            <li
              key={l.href}
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms", borderBottom: '1px solid rgba(201,168,76,0.15)' }}
              className={`py-4 transition-all duration-300 ${
                open ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
              }`}
            >
              <a href={l.href} onClick={() => setOpen(false)} className="hover:text-yellow-400 transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="p-6">
          <a
            href={business.phoneHref}
            className="flex items-center justify-center gap-2 rounded-full text-base font-bold px-5 py-3.5 w-full"
            style={{ backgroundColor: '#C9A84C', color: '#0D0D0D' }}
          >
            <Phone size={18} />
            Call {business.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  );
}
