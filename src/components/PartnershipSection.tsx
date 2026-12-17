import Image from "next/image";
import { BrandLogo } from "@/components/BrandLogo";
import { ARTIST_PORTRAIT_STUDIO, LOGO_INBIDZ } from "@/lib/artwork";
import { SITE } from "@/lib/config";
import { ARTIST, STUDIO } from "@/lib/content";

export function PartnershipSection() {
  return (
    <section className="bg-blush/40">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:gap-16 md:px-8 md:py-28">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-magenta uppercase">
            Meet our InBidz Partner
          </p>
          <h2 className="mt-4 font-display text-3xl text-navy md:text-5xl">
            {ARTIST.name}
          </h2>
          <p className="mt-3 font-display text-lg italic text-charcoal/70">
            {ARTIST.title}
          </p>
          <p className="prose-measure mt-6 leading-relaxed text-charcoal/75">
            Art Planet is an independent creative studio and{" "}
            {STUDIO.partnershipTitle} — connecting Roshani&apos;s artistic
            expertise with customers looking for meaningful, personalized
            creative work.
          </p>
          <p className="mt-4 text-sm font-medium tracking-wide text-magenta">
            {SITE.partnership} · {SITE.location}
          </p>
        </div>

        <div className="flex flex-col items-center gap-8 md:items-start">
          <div className="relative size-56 overflow-hidden rounded-full border-[6px] border-royal/80 md:size-64">
            <Image
              src={ARTIST_PORTRAIT_STUDIO}
              alt="Roshani Sahu, founder of Art Planet"
              fill
              className="object-cover object-top"
              sizes="256px"
            />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 md:justify-start">
            <Image
              src={LOGO_INBIDZ}
              alt="InBidz Partner Studio"
              width={120}
              height={40}
              className="h-9 w-auto"
            />
            <BrandLogo size="md" />
          </div>
        </div>
      </div>
    </section>
  );
}
