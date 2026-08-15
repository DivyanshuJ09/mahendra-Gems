import { MapPin, Phone, Clock, MessageCircle, Navigation, Check } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { BUSINESS, directionsUrl, mapEmbedUrl, whatsappUrl } from "@/lib/business";

export function ContactSection() {
  return (
    <section className="bg-ivory py-20 lg:py-28">
      <div className="container-lux grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">Visit Our Store</h2>
          <span className="gold-rule mt-7" />

          <div className="mt-9 space-y-7">
            <div>
              <h3 className="font-display text-2xl">{BUSINESS.name}</h3>
            </div>
            <div className="flex gap-4">
              <MapPin className="mt-0.5 size-5 shrink-0 text-gold" strokeWidth={1.2} aria-hidden="true" />
              <address className="not-italic text-sm leading-relaxed text-muted-foreground">
                {BUSINESS.address}
              </address>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-0.5 size-5 shrink-0 text-gold" strokeWidth={1.2} aria-hidden="true" />
              <a href={BUSINESS.phoneHref} className="text-sm text-muted-foreground hover:text-gold">
                {BUSINESS.phoneDisplay}
              </a>
            </div>
            <div className="flex gap-4">
              <Clock className="mt-0.5 size-5 shrink-0 text-gold" strokeWidth={1.2} aria-hidden="true" />
              <p className="text-sm text-muted-foreground">Open daily · {BUSINESS.hours}</p>
            </div>
            <div>
              <h4 className="eyebrow">Services</h4>
              <ul className="mt-4 space-y-2.5">
                {BUSINESS.services.map((s) => (
                  <li key={s} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="size-4 text-gold" strokeWidth={1.4} aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-ink hover:opacity-90"
            >
              <Navigation className="size-3.5" aria-hidden="true" /> Get Directions
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="btn-base border border-foreground/15 hover:border-gold hover:text-gold"
            >
              <Phone className="size-3.5" aria-hidden="true" /> Call Now
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-gold hover:btn-gold-hover"
            >
              <MessageCircle className="size-3.5" aria-hidden="true" /> WhatsApp Us
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="h-[24rem] overflow-hidden border border-border shadow-[var(--shadow-soft)] lg:h-full lg:min-h-[32rem]">
            <iframe
              title={`Map showing the location of ${BUSINESS.name} in Telipara, Chhattisgarh`}
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full border-0"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
