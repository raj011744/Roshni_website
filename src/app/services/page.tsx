import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WA_MESSAGES } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Customized paintings, wall murals, resin art, portrait commissions, designer rangoli, gifts, bridal mehndi, makeup, and wedding creativity by Art Planet.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Creative services for homes, celebrations, and spaces."
        subtitle="Each offering is customized — approachable to discuss, professional to execute."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <ServiceShowcase detailed />
      </section>
      <section className="border-t border-navy/10 bg-blush/30 px-5 py-16 text-center md:px-8">
        <h2 className="font-display text-3xl text-navy">
          Not sure which service fits?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-charcoal/70">
          Tell Roshani what you have in mind — she&apos;ll help you find the right
          creative path.
        </p>
        <div className="mt-8 flex justify-center">
          <WhatsAppButton message={WA_MESSAGES.general} />
        </div>
      </section>
    </>
  );
}
