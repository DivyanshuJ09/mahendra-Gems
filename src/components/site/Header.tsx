import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { BUSINESS, whatsappUrl } from "@/lib/business";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/collections", label: "Collections" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-dark py-2 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.8)]"
          : "bg-gradient-to-b from-ink/70 to-transparent py-4"
      }`}
    >
      <div className="container-lux flex items-center justify-between gap-4">
        <Link to="/" className="group flex flex-col leading-none" onClick={() => setOpen(false)}>
          <span
            className={`font-display text-ink-foreground transition-all duration-500 ${
              scrolled ? "text-lg md:text-xl" : "text-xl md:text-2xl"
            }`}
          >
            Mahendra <span className="text-gold-gradient">Gems</span> &amp; Jewellers
          </span>
          <span className="mt-1 hidden text-[0.6rem] uppercase tracking-[0.34em] text-ink-foreground/55 md:block">
            Telipara · Chhattisgarh
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-gold" }}
              className="relative text-xs uppercase tracking-[0.2em] text-ink-foreground/80 transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={BUSINESS.phoneHref} className="btn-base btn-outline-light hover:bg-white/15">
            <Phone className="size-3.5" aria-hidden="true" /> Call Now
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base btn-gold hover:btn-gold-hover"
          >
            <MessageCircle className="size-3.5" aria-hidden="true" /> WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex size-10 items-center justify-center rounded-sm border border-white/20 text-ink-foreground lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        className={`overflow-hidden bg-ink/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 lg:hidden ${
          open ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="container-lux flex flex-col gap-1 py-6" aria-label="Mobile">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-gold" }}
              onClick={() => setOpen(false)}
              className="border-b border-white/5 py-3 text-sm uppercase tracking-[0.22em] text-ink-foreground/85"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-5 flex flex-col gap-3">
            <a href={BUSINESS.phoneHref} className="btn-base btn-outline-light w-full">
              <Phone className="size-3.5" aria-hidden="true" /> Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-gold w-full"
            >
              <MessageCircle className="size-3.5" aria-hidden="true" /> WhatsApp Enquiry
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
