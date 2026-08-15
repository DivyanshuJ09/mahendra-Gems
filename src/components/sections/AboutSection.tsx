import { Link } from "@tanstack/react-router";
import aboutImg from "@/assets/about-craft.jpg";
import { Reveal } from "@/components/site/Reveal";
import { BUSINESS } from "@/lib/business";

export function AboutSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-lux grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <span className="eyebrow">About Us</span>
          <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
            Crafting Moments,
            <span className="block text-gold-gradient">Creating Memories</span>
          </h2>
          <span className="gold-rule mt-7" />
          <div className="mt-7 space-y-5 text-[0.95rem] leading-relaxed text-muted-foreground">
            <p>
              Mahendra Gems &amp; Jewellers is a jewellery store in Telipara, Chhattisgarh,
              dedicated to beautiful jewellery, trusted service and quality craftsmanship. Every
              piece in our showroom is chosen for its design, detail and finish.
            </p>
            <p>
              Whether you are shopping for a wedding, a festival, a gift or something to wear every
              day, our team takes the time to understand what you are looking for and helps you
              explore options at a comfortable pace.
            </p>
            <p>
              Visit us to see the collection in person, or reach out on WhatsApp and we will be glad
              to assist. We offer in-store shopping, in-store pickup and delivery.
            </p>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn-base btn-ink hover:opacity-90">
              Visit Our Store
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="btn-base border border-foreground/15 hover:border-gold hover:text-gold"
            >
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={120}>
          <div className="relative">
            <div className="absolute -inset-3 -z-10 hidden border border-gold/30 sm:block" />
            <div className="zoom-frame overflow-hidden">
              <img
                src={aboutImg}
                alt="Jeweller polishing a gold necklace on an ivory workbench"
                width={1200}
                height={1408}
                loading="lazy"
                className="h-[26rem] w-full object-cover sm:h-[34rem]"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
