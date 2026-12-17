type Props = {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export function SectionHeading({
  title,
  subtitle,
  align = "left",
  light = false,
  className = "",
}: Props) {
  return (
    <div
      className={`mb-10 md:mb-14 ${align === "center" ? "text-center mx-auto" : ""} ${className}`}
    >
      <h2
        className={`font-display text-3xl leading-tight md:text-5xl ${
          light ? "text-ivory" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`prose-measure mt-4 text-base leading-relaxed md:text-lg ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-ivory/75" : "text-charcoal/70"}`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
