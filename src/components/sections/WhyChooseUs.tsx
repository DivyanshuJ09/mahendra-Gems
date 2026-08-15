import { Sparkles, BadgeCheck, Users, Store, PackageCheck, Truck } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

const ITEMS = [
  {
    icon: Sparkles,
    title: "Elegant Designs",
    text: "A collection covering traditional Indian styling and contemporary designs.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Focused",
    text: "Pieces selected with attention to detail, finishing and durability.",
  },
  {
    icon: Users,
    title: "Personalized Assistance",
    text: "Our team helps you choose jewellery suited to your occasion and preference.",
  },
  {
    icon: Store,
    title: "In-Store Shopping",
    text: "See, try and compare designs in person at our Telipara showroom.",
  },
  {
    icon: PackageCheck,
    title: "Convenient Pickup",
    text: "Reserve what you like and collect it from the store at your convenience.",
  },
  {
    icon: Truck,
    title: "Delivery Available",
    text: "Prefer to receive your order? Delivery is available on request.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-ink-foreground lg:py-28">
      <div className="container-lux">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Why Choose Us</span>
          <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
            Why Choose Mahendra Gems &amp; Jewellers?
          </h2>
          <span className="gold-rule mt-7" />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 90}>
              <div className="glass-dark h-full p-8 transition-colors duration-500 hover:border-gold/40">
                <item.icon className="size-6 text-gold" strokeWidth={1} aria-hidden="true" />
                <h3 className="mt-6 font-display text-xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-foreground/60">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
