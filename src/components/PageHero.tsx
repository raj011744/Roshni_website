type Props = {
  title: string;
  subtitle?: string;
};

export function PageHero({ title, subtitle }: Props) {
  return (
    <section className="border-b border-navy/10 bg-gradient-to-b from-blush/50 to-ivory pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h1 className="max-w-4xl font-display text-4xl leading-tight text-navy md:text-6xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="prose-measure mt-5 text-lg leading-relaxed text-charcoal/70">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
