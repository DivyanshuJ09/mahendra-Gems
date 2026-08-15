import { Link } from "@tanstack/react-router";
import { collections } from "@/data/collections";
import { Reveal } from "@/components/site/Reveal";

export function CollectionsGrid({
  heading = "Our Collections",
  intro = "Explore gold, bridal, diamond and traditional jewellery at our Telipara showroom.",
}: {
  heading?: string;
  intro?: string;
}) {
  return (
    <section className="bg-ivory py-20 lg:py-28">
      <div className="container-lux">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Collections</span>
          <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">{heading}</h2>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">{intro}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 4) * 80}>
              <Link
                to="/collections/$slug"
                params={{ slug: c.slug }}
                className="group block h-full"
                aria-label={`View ${c.name}`}
              >
                <div className="zoom-frame relative overflow-hidden bg-ink">
                  <img
                    src={c.image}
                    alt={c.alt}
                    width={900}
                    height={1100}
                    loading="lazy"
                    className="h-[20rem] w-full object-cover sm:h-[24rem]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-2xl text-ink-foreground">{c.name}</h3>
                    <p className="mt-2 max-h-0 overflow-hidden text-xs leading-relaxed text-ink-foreground/70 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                      {c.short}
                    </p>
                    <span className="mt-3 inline-block text-[0.65rem] uppercase tracking-[0.24em] text-gold">
                      View Collection
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
