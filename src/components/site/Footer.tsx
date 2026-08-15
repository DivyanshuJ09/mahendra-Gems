import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MessageCircle, MapPin, Phone, Clock } from "lucide-react";
import { BUSINESS, whatsappUrl } from "@/lib/business";

const QUICK = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/collections", label: "Collections" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-lux grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div className="lg:col-span-2 lg:pr-12">
          <h2 className="font-display text-2xl">
            Mahendra <span className="text-gold-gradient">Gems</span> &amp; Jewellers
          </h2>
          <span className="gold-rule mt-5" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-foreground/65">
            {BUSINESS.tagline}
          </p>
          <div className="mt-7 flex gap-3">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="flex size-10 items-center justify-center rounded-sm border border-white/15 transition-colors hover:border-gold hover:text-gold"
            >
              <MessageCircle className="size-4" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex size-10 items-center justify-center rounded-sm border border-white/15 transition-colors hover:border-gold hover:text-gold"
            >
              <Instagram className="size-4" />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex size-10 items-center justify-center rounded-sm border border-white/15 transition-colors hover:border-gold hover:text-gold"
            >
              <Facebook className="size-4" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <h3 className="eyebrow">Quick Links</h3>
          <ul className="mt-6 space-y-3 text-sm text-ink-foreground/70">
            {QUICK.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="eyebrow">Contact</h3>
          <ul className="mt-6 space-y-4 text-sm text-ink-foreground/70">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={BUSINESS.phoneHref} className="hover:text-gold">
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <address className="not-italic leading-relaxed">{BUSINESS.addressShort}</address>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <span>Open daily {BUSINESS.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-lux py-6 text-center text-xs tracking-wide text-ink-foreground/45">
          © 2026 Mahendra Gems &amp; Jewellers. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
