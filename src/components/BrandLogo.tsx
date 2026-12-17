import Image from "next/image";
import { LOGO_ART_PLANET } from "@/lib/artwork";

type Props = {
  className?: string;
  priority?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { width: 140, height: 45, className: "h-9 w-auto md:h-10" },
  md: { width: 180, height: 58, className: "h-11 w-auto md:h-12" },
  lg: { width: 240, height: 76, className: "h-14 w-auto md:h-16" },
};

/** Transparent Art Planet mark — mix-blend removes any residual white so it never reads as a box. */
export function BrandLogo({
  className = "",
  priority = false,
  size = "md",
}: Props) {
  const s = sizes[size];
  return (
    <Image
      src={LOGO_ART_PLANET}
      alt="Art Planet — Paintings, Wall Art, Murals"
      width={s.width}
      height={s.height}
      priority={priority}
      unoptimized
      className={`${s.className} bg-transparent object-contain mix-blend-multiply ${className}`}
    />
  );
}
