import { Phone, MessageCircle } from "lucide-react";
import { collections } from "@/data/collections";
import { Reveal } from "@/components/site/Reveal";
import { BUSINESS, whatsappUrl } from "@/lib/business";

const FEATURED = ["bridal-jewellery", "diamond-jewellery", "gold-jewellery"];

export function Featured() {
  const items = collections.filter((c) => FEATURED.includes(c.slug));

  return (
    <section className="py-20 lg:py-28">
      <div className="container-lux">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Featured Jewellery</span>
          <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
            Pieces Worth a Closer Look
          </h2>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">
            Enquire about any design on WhatsApp or call the store — our team will share the details
            and help you plan a visit.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.slug} delay={i * 100}>
              <article className="card-lux group flex h-full flex-col hover:shadow-[var(--shadow-lift)]">
                <div className="zoom-frame overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={900}
                    height={1100}
                    loading="lazy"
                    className="h-72 w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-2xl">{item.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {item.short}
                  </p>
                  <div className="mt-7 flex flex-col gap-2.5">
                    <a
                      href={whatsappUrl(
                        `Hello Mahendra Gems & Jewellers, I would like to enquire about your ${item.name}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-base btn-gold w-full hover:btn-gold-hover"
                    >
                      <MessageCircle className="size-3.5" aria-hidden="true" /> Enquire Now
                    </a>
                    <a
                      href={BUSINESS.phoneHref}
                      className="btn-base w-full border border-foreground/15 hover:border-gold hover:text-gold"
                    >
                      <Phone className="size-3.5" aria-hidden="true" /> Call Store
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
