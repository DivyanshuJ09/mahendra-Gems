export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="bg-ink pt-36 pb-16 text-ink-foreground lg:pt-44 lg:pb-24">
      <div className="container-lux max-w-3xl">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {intro ? (
          <p className="mt-6 text-[0.95rem] leading-relaxed text-ink-foreground/65">{intro}</p>
        ) : null}
        <span className="gold-rule mt-8" />
      </div>
    </section>
  );
}
