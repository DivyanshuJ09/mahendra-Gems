import { createFileRoute } from "@tanstack/react-router";
import { Store, PackageCheck, Truck } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Experience } from "@/components/sections/Experience";
import { EnquiryBand } from "@/components/sections/EnquiryBand";
import storeInterior from "@/assets/store-interior.jpg";

const title = "Services | Mahendra Gems & Jewellers, Telipara";
const description =
  "In-store shopping, in-store pickup and delivery at Mahendra Gems & Jewellers, a jewellery store in Telipara, Chhattisgarh.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const SERVICES = [
  {
    icon: Store,
    title: "In-Store Shopping",
    text: "Browse the full collection at our Telipara showroom with help from our team whenever you need it.",
  },
  {
    icon: PackageCheck,
    title: "In-Store Pickup",
    text: "Enquire ahead on WhatsApp or by phone, and collect your selection from the store at a time that suits you.",
  },
  {
    icon: Truck,
    title: "Delivery",
    text: "Prefer to receive your order instead of collecting it? Delivery is available — get in touch for details.",
  },
];

function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Shop the Way That Suits You"
        intro="Three simple ways to shop with Mahendra Gems & Jewellers."
      />

      <section className="py-20 lg:py-28">
        <div className="container-lux grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="grid gap-6">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <div className="card-lux flex gap-6 p-8 hover:shadow-[var(--shadow-lift)]">
                  <s.icon className="size-6 shrink-0 text-gold" strokeWidth={1} aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-2xl">{s.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150}>
            <div className="zoom-frame overflow-hidden">
              <img
                src={storeInterior}
                alt="Interior of the Mahendra Gems & Jewellers showroom with lit display cases"
                width={1400}
                height={1000}
                loading="lazy"
                className="h-[24rem] w-full object-cover lg:h-[32rem]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <Experience />
      <WhyChooseUs />
      <EnquiryBand />
    </>
  );
}
