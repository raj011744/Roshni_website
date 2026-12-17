import Image from "next/image";
import Link from "next/link";
import { HeroSection } from "@/components/HeroSection";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { ArtworkGallery } from "@/components/ArtworkGallery";
import { PartnershipSection } from "@/components/PartnershipSection";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  ARTIST_PORTRAIT,
  ARTWORK,
  HOME_GALLERY_IDS,
  HOME_SERVICE_IMAGES,
} from "@/lib/artwork";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/config";
import {
  ARTIST,
  CTA_COPY,
  GALLERY_COPY,
  SERVICE_GROUPS,
  STUDIO,
} from "@/lib/content";
import { WA_MESSAGES } from "@/lib/whatsapp";

export default function HomePage() {
  const featuredServices = SERVICES.filter((s) =>
    [
      "paintings",
      "murals",
      "resin",
      "portraits",
      "rangoli",
      "gifting",
      "wedding",
    ].includes(s.id),
  ).map((s) => {
    const override = HOME_SERVICE_IMAGES[s.id];
    return override ? { ...s, ...override } : s;
  });

  const homeGallery = HOME_GALLERY_IDS.map(
    (id) => ARTWORK.find((a) => a.id === id)!,
  ).filter(Boolean);

  return (
    <>
      <HeroSection />

      {/* Meet the Artist — from partner slide content */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <p className="font-display text-sm tracking-[0.18em] text-magenta uppercase md:text-base">
          Meet the Artist
        </p>
        <h2 className="mt-3 font-display text-4xl text-navy md:text-6xl">
          {ARTIST.name}
        </h2>
        <div className="mt-2 h-1 w-16 bg-magenta" />

        <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-7">
            <p className="text-lg leading-relaxed text-charcoal/80 md:text-xl">
              {ARTIST.shortBio}
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {ARTIST.roles.map((role, i) => (
                <div
                  key={role.title}
                  className={`sm:border-l sm:pl-5 ${
                    i === 0
                      ? "sm:border-royal/40"
                      : i === 1
                        ? "sm:border-magenta/40"
                        : "sm:border-gold/50"
                  }`}
                >
                  <h3 className="font-display text-xl text-navy">{role.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                    {role.detail}
                  </p>
                </div>
              ))}
            </div>

            <blockquote className="mt-12 border-l-2 border-magenta pl-5 font-display text-xl italic leading-relaxed text-navy md:text-2xl">
              “{ARTIST.quote}”
            </blockquote>
          </div>

          <div className="md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src={ARTIST_PORTRAIT}
                alt="Roshani Sahu with her artworks at Art Planet"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
            <p className="mt-4 text-sm text-charcoal/55">
              {SITE.location} · {SITE.partnership}
            </p>
          </div>
        </div>
      </section>

      {/* Services overview from Work with Roshani slide */}
      <section className="border-y border-navy/10 bg-blush/30">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <p className="text-xs font-medium tracking-[0.2em] text-magenta uppercase">
            {CTA_COPY.eyebrow}
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl text-navy md:text-5xl">
            {CTA_COPY.title}
          </h2>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-display text-2xl text-royal">
                {SERVICE_GROUPS.studio.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {SERVICE_GROUPS.studio.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-charcoal/80">
                    <span className="size-1.5 rounded-full bg-royal" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-2xl text-magenta">
                {SERVICE_GROUPS.celebrations.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {SERVICE_GROUPS.celebrations.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-charcoal/80">
                    <span className="size-1.5 rounded-full bg-magenta" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/services"
              className="inline-flex rounded-full bg-navy px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-magenta"
            >
              Explore all services
            </Link>
            <p className="text-sm text-charcoal/55">{STUDIO.locationNote}</p>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-5 py-6 md:px-8">
          <SectionHeading
            title="Services crafted for spaces and celebrations."
            subtitle="From studio commissions to festival creativity — every project is personal."
          />
          <ServiceShowcase services={featuredServices} />
        </div>
      </section>

      {/* Selected Works — from slide 3 */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <p className="font-display text-sm tracking-[0.18em] text-magenta uppercase">
              {GALLERY_COPY.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-navy md:text-5xl">
              {GALLERY_COPY.title}
            </h2>
            <p className="mt-3 text-charcoal/70">{GALLERY_COPY.subtitle}</p>
          </div>
          <Link
            href="/gallery"
            className="shrink-0 text-sm font-medium text-royal hover:text-magenta"
          >
            View full gallery →
          </Link>
        </div>
        <ArtworkGallery items={homeGallery} showFilters={false} />
        <p className="mt-8 text-sm tracking-wide text-charcoal/45 uppercase">
          {GALLERY_COPY.footer}
        </p>
      </section>

      <PartnershipSection />

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 text-center md:px-8 md:py-28">
        <p className="text-xs font-medium tracking-[0.2em] text-magenta uppercase">
          {CTA_COPY.eyebrow}
        </p>
        <h2 className="mx-auto mt-3 max-w-3xl font-display text-3xl text-navy md:text-5xl">
          {CTA_COPY.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-charcoal/70">{CTA_COPY.support}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <WhatsAppButton
            message={WA_MESSAGES.general}
            label="Discuss Your Project on WhatsApp"
            variant="primary"
          />
          <a
            href={SITE.instagram.artPlanet}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full border border-navy/20 px-6 py-3 text-sm font-medium text-navy transition-colors hover:border-magenta hover:text-magenta"
          >
            {SITE.instagram.handle}
          </a>
        </div>
        <p className="mt-6 text-sm text-charcoal/50">{STUDIO.locationNote}</p>
      </section>
    </>
  );
}
