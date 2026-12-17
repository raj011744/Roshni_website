import Image from "next/image";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { NAV_LINKS, SITE } from "@/lib/config";
import { LOGO_INBIDZ } from "@/lib/artwork";
import { whatsappUrl, WA_MESSAGES } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-navy/10 bg-blush/50 text-navy">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <BrandLogo size="md" className="mb-6" />
          <p className="prose-measure leading-relaxed text-charcoal/70">
            The creative studio of {SITE.founder} in {SITE.location} — customized
            paintings, murals, resin art, designer rangoli, and celebration
            creativity.
          </p>
          <p className="mt-4 text-sm text-charcoal/55">
            {SITE.partnership} · {SITE.location}
          </p>
          <div className="mt-6 flex items-center gap-4">
            <Image
              src={LOGO_INBIDZ}
              alt="InBidz"
              width={96}
              height={32}
              className="h-7 w-auto opacity-80"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <p className="mb-4 text-sm font-medium tracking-wide text-navy">
            Explore
          </p>
          <ul className="space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-charcoal/70 transition-colors hover:text-magenta"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="mb-4 text-sm font-medium tracking-wide text-navy">
            Connect
          </p>
          <a
            href={whatsappUrl(WA_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-6 inline-flex rounded-full bg-magenta px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy"
          >
            WhatsApp Enquiry
          </a>
          <div className="flex flex-col gap-3">
            <a
              href={SITE.instagram.artPlanet}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-charcoal/70 transition-colors hover:text-magenta"
            >
              <Instagram className="size-4" />
              @artplanet156
            </a>
            <a
              href={SITE.instagram.mehndi}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-charcoal/70 transition-colors hover:text-magenta"
            >
              <Instagram className="size-4" />
              @sonalmehndiart
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-navy/10 px-5 py-6 text-center text-xs text-charcoal/45 md:px-8">
        © {new Date().getFullYear()} {SITE.name} by {SITE.founder}. All rights
        reserved.
      </div>
    </footer>
  );
}
