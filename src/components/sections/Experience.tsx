import { Reveal } from "@/components/site/Reveal";

const STEPS = [
  { n: "01", title: "Visit", text: "Visit our store and explore our jewellery collection." },
  {
    n: "02",
    title: "Explore",
    text: "Take your time discovering designs that match your style and occasion.",
  },
  {
    n: "03",
    title: "Choose",
    text: "Our team can assist you in finding jewellery suited to your requirements.",
  },
  {
    n: "04",
    title: "Enjoy",
    text: "Shop conveniently with in-store pickup and delivery options.",
  },
];

export function Experience() {
  return (
    <section className="bg-sand py-20 lg:py-28">
      <div className="container-lux">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">The Experience</span>
          <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
            How Shopping With Us Works
          </h2>
        </Reveal>

        <ol className="relative mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div
            className="absolute left-0 right-0 top-3 hidden h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent lg:block"
            aria-hidden="true"
          />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} as="li" delay={i * 110} className="relative">
              <span
                className="block size-2.5 rotate-45 border border-gold bg-sand"
                aria-hidden="true"
              />
              <span className="mt-6 block font-display text-3xl text-gold/70">{s.n}</span>
              <h3 className="mt-2 font-display text-2xl">{s.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {s.text}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
