import type { Metadata } from "next";
import { Instagram, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE } from "@/lib/config";
import { STUDIO } from "@/lib/content";
import { WA_MESSAGES } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Art Planet by Roshani Sahu in Durg, Chhattisgarh on WhatsApp or Instagram to discuss custom artwork and creative services.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's start a conversation."
        subtitle="The best way to reach Art Planet is WhatsApp — fast, personal, and perfect for sharing references."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-navy md:text-4xl">
              {SITE.name}
            </h2>
            <p className="mt-2 text-lg text-charcoal/70">
              Founded by {SITE.founder}
            </p>
            <p className="mt-1 text-charcoal/60">{SITE.founderTitle}</p>
            <p className="mt-6 flex items-center gap-2 text-sm text-charcoal/70">
              <MapPin className="size-4 text-magenta" />
              {SITE.location}
            </p>
            <p className="mt-3 text-sm text-charcoal/55">
              {SITE.partnership} · {SITE.partnershipStudio}
            </p>

            <div className="mt-10">
              <WhatsAppButton
                message={WA_MESSAGES.general}
                label="WhatsApp Enquiry"
                className="w-full sm:w-auto"
              />
            </div>
            <p className="mt-4 text-sm text-charcoal/50">{STUDIO.locationNote}</p>
          </div>

          <div className="space-y-8 rounded-3xl bg-blush/40 p-8 md:p-10">
            <div>
              <h3 className="font-display text-2xl text-navy">Instagram</h3>
              <div className="mt-5 space-y-4">
                <a
                  href={SITE.instagram.artPlanet}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-charcoal/80 transition-colors hover:text-magenta"
                >
                  <Instagram className="size-5" />
                  <span>
                    Art Planet —{" "}
                    <span className="text-royal">{SITE.instagram.handle}</span>
                  </span>
                </a>
                <a
                  href={SITE.instagram.mehndi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-charcoal/80 transition-colors hover:text-magenta"
                >
                  <Instagram className="size-5" />
                  <span>
                    Mehndi Art —{" "}
                    <span className="text-royal">@sonalmehndiart</span>
                  </span>
                </a>
              </div>
            </div>

            <div className="border-t border-navy/10 pt-8">
              <h3 className="font-display text-2xl text-navy">
                Prefer to outline a project?
              </h3>
              <p className="mt-3 text-charcoal/70">
                Use the commission form for structured project details — it opens
                WhatsApp with everything filled in.
              </p>
              <a
                href="/commission"
                className="mt-5 inline-flex text-sm font-medium text-royal hover:text-magenta"
              >
                Go to Commission a Project →
              </a>
            </div>

            <p className="text-xs leading-relaxed text-charcoal/45">
              Street address and email will appear here once verified. Confirmed
              details: studio in {SITE.location}, Instagram{" "}
              {SITE.instagram.handle}, and WhatsApp enquiries.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
