import { ShieldCheck, Gem, HandHeart, Truck } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

const ITEMS = [
  {
    icon: ShieldCheck,
    title: "Trusted Jewellery Store",
    text: "A familiar name for jewellery buyers in Telipara and nearby areas.",
  },
  {
    icon: Gem,
    title: "Quality Craftsmanship",
    text: "Designs selected for their finishing, detail and lasting appeal.",
  },
  {
    icon: HandHeart,
    title: "Personalized Service",
    text: "Unhurried guidance to help you choose the right piece.",
  },
  {
    icon: Truck,
    title: "Convenient Delivery",
    text: "In-store shopping, in-store pickup and delivery options.",
  },
];

export function TrustBar() {
  return (
    <section className="border-b border-border bg-ivory py-16 lg:py-20">
      <div className="container-lux grid gap-px overflow-hidden bg-border sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item, i) => (
          <Reveal key={item.title} delay={i * 90}>
            <div className="group h-full bg-ivory p-8 transition-colors duration-500 hover:bg-card">
              <item.icon
                className="size-6 text-gold transition-transform duration-500 group-hover:-translate-y-1"
                strokeWidth={1}
                aria-hidden="true"
              />
              <h3 className="mt-6 font-display text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
