"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HERO_ARTWORK, LOGO_INBIDZ } from "@/lib/artwork";
import { SITE } from "@/lib/config";
import { whatsappUrl, WA_MESSAGES } from "@/lib/whatsapp";

export function HeroSection() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ivory">
      <div className="absolute inset-0">
        <Image
          src={HERO_ARTWORK.src}
          alt={HERO_ARTWORK.alt}
          fill
          priority
          className="object-cover object-[58%_42%] scale-110"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ivory from-[4%] via-ivory/88 via-[34%] to-transparent to-[68%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ivory/55 via-transparent to-ivory/20" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:px-8 md:pb-24 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-6 flex items-center gap-2.5">
            <Image
              src={LOGO_INBIDZ}
              alt="InBidz"
              width={72}
              height={24}
              className="h-5 w-auto opacity-75"
            />
            <span className="text-[12px] font-medium tracking-wide text-charcoal/65">
              {SITE.partnership}
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[1.08] text-navy sm:text-5xl md:text-6xl lg:text-7xl">
            Art That Brings Your Imagination to Life.
          </h1>
          <p className="prose-measure mt-6 text-base leading-relaxed text-charcoal/75 md:text-lg">
            From personalized paintings and statement murals to handcrafted resin
            art and unforgettable celebrations, Art Planet transforms your ideas
            into meaningful artistic experiences.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center rounded-full bg-magenta px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-navy"
            >
              Explore Our Creations
            </Link>
            <a
              href={whatsappUrl(WA_MESSAGES.commission)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-navy/25 bg-transparent px-7 py-3.5 text-sm font-medium text-navy transition-colors hover:border-magenta hover:text-magenta"
            >
              Start Your Custom Project
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
