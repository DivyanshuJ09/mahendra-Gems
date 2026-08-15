import { Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-jewellery.jpg";
import { BUSINESS } from "@/lib/business";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden bg-ink">
      <img
        src={heroImg}
        alt="Ornate Indian bridal gold necklace and earrings on dark velvet"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-center opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />

      <div className="container-lux relative z-10 pt-32 pb-20">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4 opacity-0 [animation:lux-in_0.9s_0.1s_ease-out_forwards]">
            <span className="gold-rule" />
            <span className="eyebrow">Jewellers in Telipara, Chhattisgarh</span>
          </div>

          <h1 className="mt-7 font-display text-[2.6rem] leading-[1.05] text-ink-foreground opacity-0 [animation:lux-in_1s_0.25s_ease-out_forwards] sm:text-6xl lg:text-7xl">
            Elegance That
            <span className="block text-gold-gradient">Lasts Forever</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-foreground/70 opacity-0 [animation:lux-in_1s_0.45s_ease-out_forwards] sm:text-lg">
            Discover timeless jewellery crafted to celebrate your most precious moments.
          </p>

          <div className="mt-10 flex flex-col gap-3 opacity-0 [animation:lux-in_1s_0.6s_ease-out_forwards] sm:flex-row sm:gap-4">
            <Link to="/collections" className="btn-base btn-gold hover:btn-gold-hover">
              Explore Collections
            </Link>
            <Link to="/contact" className="btn-base btn-outline-light hover:bg-white/15">
              Visit Our Store
            </Link>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-2 gap-x-8 gap-y-6 border-t border-white/10 pt-8 opacity-0 [animation:lux-in_1s_0.8s_ease-out_forwards] sm:grid-cols-3">
            <div>
              <dt className="eyebrow">Open Daily</dt>
              <dd className="mt-2 text-sm text-ink-foreground/75">{BUSINESS.hours}</dd>
            </div>
            <div>
              <dt className="eyebrow">Call Us</dt>
              <dd className="mt-2 text-sm text-ink-foreground/75">
                <a href={BUSINESS.phoneHref} className="hover:text-gold">
                  {BUSINESS.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="eyebrow">Services</dt>
              <dd className="mt-2 text-sm text-ink-foreground/75">Shopping · Pickup · Delivery</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
