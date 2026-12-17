import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ArtworkGallery } from "@/components/ArtworkGallery";
import { GALLERY_COPY } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse paintings, portraits, wall art, resin creations, traditional art, personalized products, rangoli, and gifts by Art Planet in Durg.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title={GALLERY_COPY.title}
        subtitle={GALLERY_COPY.subtitle}
      />
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
        <p className="mb-8 font-display text-sm tracking-[0.18em] text-magenta uppercase">
          {GALLERY_COPY.eyebrow}
        </p>
        <ArtworkGallery />
        <p className="mt-10 text-sm tracking-wide text-charcoal/45 uppercase">
          {GALLERY_COPY.footer}
        </p>
      </section>
    </>
  );
}
