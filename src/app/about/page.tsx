import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  ARTIST_AT_WORK,
  ARTIST_PORTRAIT,
  ARTIST_PORTRAIT_STUDIO,
} from "@/lib/artwork";
import { SITE } from "@/lib/config";
import { ARTIST, STUDIO } from "@/lib/content";
import { WA_MESSAGES } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About the Artist",
  description:
    "Meet Roshani Sahu — artist, educator, Guest Lecturer, and founder of Art Planet in Durg, Chhattisgarh.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Every Artist Has a Story. Here's Hers."
        subtitle={`${ARTIST.shortBio}`}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:gap-16 md:px-8 md:py-24">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl md:col-span-5">
          <Image
            src={ARTIST_PORTRAIT}
            alt="Roshani Sahu standing with her artworks"
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 40vw"
            priority
          />
        </div>
        <div className="md:col-span-7">
          <p className="font-display text-sm tracking-[0.18em] text-magenta uppercase">
            Meet the Artist
          </p>
          <h2 className="mt-3 font-display text-4xl text-navy md:text-5xl">
            {ARTIST.name}
          </h2>
          <p className="mt-2 font-display text-lg italic text-charcoal/65">
            {ARTIST.title}
          </p>
          <div className="mt-3 h-1 w-14 bg-magenta" />

          <blockquote className="mt-8 border-l-2 border-magenta pl-6 font-display text-xl leading-relaxed text-navy md:text-2xl">
            My name is Roshani Sahu. I am an artist, educator, and creative studio
            founder. Alongside working as a Guest Lecturer at a college, I operate
            my own creative studio — Art Planet in {SITE.location} — where I bring
            artistic ideas to life through customized paintings, wall art, resin
            creations, and personalized projects.
          </blockquote>
          <p className="mt-6 leading-relaxed text-charcoal/75">
            With the support of my dedicated team, I also work on bridal mehndi,
            makeup, designer rangoli, customized gift hampers, and creative wedding
            and festival arrangements.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/75">
            For me, art is more than decoration. It is a way to express emotions,
            personalize spaces, and make special moments unforgettable.
          </p>
        </div>
      </section>

      <section className="bg-blush/35">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-8 sm:grid-cols-3">
            {ARTIST.roles.map((role, i) => (
              <div
                key={role.title}
                className={`border-l-2 pl-5 ${
                  i === 0
                    ? "border-royal/50"
                    : i === 1
                      ? "border-magenta/50"
                      : "border-gold/60"
                }`}
              >
                <h2 className="font-display text-2xl text-navy">{role.title}</h2>
                <p className="mt-3 leading-relaxed text-charcoal/75">
                  {role.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl">
              <Image
                src={ARTIST_AT_WORK}
                alt="Roshani Sahu creating a large-scale rangoli portrait"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <blockquote className="font-display text-2xl italic leading-relaxed text-navy md:text-3xl">
                “{ARTIST.quote}”
              </blockquote>
              <p className="mt-6 text-sm text-charcoal/55">
                {STUDIO.name} · {SITE.location} · {SITE.partnership}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-3xl flex-col items-center px-5 py-20 text-center md:px-8">
        <div className="relative mb-8 size-32 overflow-hidden rounded-full border-4 border-royal/70">
          <Image
            src={ARTIST_PORTRAIT_STUDIO}
            alt="Roshani Sahu"
            fill
            className="object-cover object-top"
            sizes="128px"
          />
        </div>
        <h2 className="font-display text-3xl text-navy md:text-4xl">
          Ready to create together?
        </h2>
        <p className="mt-4 text-charcoal/70">
          Share your idea — Roshani and the Art Planet team would love to hear it.
        </p>
        <div className="mt-8 flex justify-center">
          <WhatsAppButton message={WA_MESSAGES.general} />
        </div>
      </section>
    </>
  );
}
