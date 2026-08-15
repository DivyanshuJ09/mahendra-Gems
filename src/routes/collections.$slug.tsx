import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { MessageCircle, Phone, ArrowLeft } from "lucide-react";
import { collections, getCollection } from "@/data/collections";
import { Reveal } from "@/components/site/Reveal";
import { EnquiryBand } from "@/components/sections/EnquiryBand";
import { BUSINESS, whatsappUrl } from "@/lib/business";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const collection = getCollection(params.slug);
    if (!collection) throw notFound();
    return { collection };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Collection Unavailable" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.collection.name} | Mahendra Gems & Jewellers, Telipara`;
    const description = `${loaderData.collection.short} Available at Mahendra Gems & Jewellers, a jewellery store in Telipara, Chhattisgarh.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `/collections/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/collections/${params.slug}` }],
    };
  },
  component: CollectionDetail,
});

function CollectionDetail() {
  const { collection } = Route.useLoaderData();
  const others = collections.filter((c) => c.slug !== collection.slug).slice(0, 4);

  return (
    <>
      <section className="bg-ink pt-28 text-ink-foreground lg:pt-36">
        <div className="container-lux grid items-center gap-12 pb-20 lg:grid-cols-2 lg:gap-16 lg:pb-28">
          <Reveal>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.24em] text-ink-foreground/60 transition-colors hover:text-gold"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" /> All Collections
            </Link>
            <h1 className="mt-7 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
              {collection.name}
            </h1>
            <span className="gold-rule mt-7" />
            <p className="mt-7 text-[0.95rem] leading-relaxed text-ink-foreground/65">
              {collection.description}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl(
                  `Hello Mahendra Gems & Jewellers, I would like to enquire about your ${collection.name}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-gold hover:btn-gold-hover"
              >
                <MessageCircle className="size-3.5" aria-hidden="true" /> Enquire on WhatsApp
              </a>
              <a href={BUSINESS.phoneHref} className="btn-base btn-outline-light hover:bg-white/15">
                <Phone className="size-3.5" aria-hidden="true" /> Call Store
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="zoom-frame overflow-hidden">
              <img
                src={collection.image}
                alt={collection.alt}
                width={900}
                height={1100}
                className="h-[26rem] w-full object-cover sm:h-[34rem]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container-lux">
          <Reveal>
            <span className="eyebrow">Continue Exploring</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">Other Collections</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 4) * 80}>
                <Link
                  to="/collections/$slug"
                  params={{ slug: c.slug }}
                  className="group block"
                  aria-label={`View ${c.name}`}
                >
                  <div className="zoom-frame relative overflow-hidden bg-ink">
                    <img
                      src={c.image}
                      alt={c.alt}
                      width={900}
                      height={1100}
                      loading="lazy"
                      className="h-64 w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                    <h3 className="absolute inset-x-0 bottom-0 p-5 font-display text-xl text-ink-foreground">
                      {c.name}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EnquiryBand />
    </>
  );
}
