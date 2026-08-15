import { MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { BUSINESS, whatsappUrl } from "@/lib/business";

export function EnquiryBand() {
  return (
    <section className="bg-ink py-16 text-ink-foreground lg:py-20">
      <div className="container-lux">
        <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <span className="eyebrow">Enquire</span>
            <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
              Have a design in mind? Message us on WhatsApp.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-foreground/60">
              Tell us what you are looking for and our team will help you plan your visit.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-gold hover:btn-gold-hover"
            >
              <MessageCircle className="size-3.5" aria-hidden="true" /> Chat With Us
            </a>
            <a href={BUSINESS.phoneHref} className="btn-base btn-outline-light hover:bg-white/15">
              <Phone className="size-3.5" aria-hidden="true" /> {BUSINESS.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
