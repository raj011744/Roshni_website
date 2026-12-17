import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { CommissionForm } from "@/components/CommissionForm";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Commission a Project",
  description:
    "Commission a custom painting, mural, resin piece, rangoli, or personalized gift with Art Planet. Share your idea and continue on WhatsApp.",
};

const STEPS = [
  {
    n: "01",
    title: "Share Your Idea",
    body: "Tell us what you want to create. Share references, photographs, dimensions, or inspiration.",
  },
  {
    n: "02",
    title: "Discuss the Concept",
    body: "Discuss the artwork, design direction, requirements, and customization options.",
  },
  {
    n: "03",
    title: "Receive a Quote",
    body: "Get a project estimate based on size, materials, complexity, and execution requirements.",
  },
  {
    n: "04",
    title: "Creation Begins",
    body: "Once the project is confirmed, the artwork moves into the creation stage.",
  },
  {
    n: "05",
    title: "Final Delivery",
    body: "The completed project is coordinated for delivery or execution according to the agreed arrangement.",
  },
];

const CATEGORIES = [
  "Custom Paintings",
  "Portrait Commissions",
  "Religious Artwork",
  "Wall Art and Murals",
  "Resin Art",
  "Institutional and Large-Scale Artwork",
  "Designer Rangoli",
  "Personalized Gifts",
];

export default function CommissionPage() {
  return (
    <>
      <PageHero
        title="Your Idea. Our Creativity. A One-of-a-Kind Creation."
        subtitle="Have a particular artwork in mind? Looking for a personalized painting, a statement mural, customized resin art, or a creative installation? Art Planet welcomes custom commissions and works with you to transform your vision into a unique creation."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <SectionHeading title="Commission categories" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <li
              key={c}
              className="border-b border-navy/15 py-4 text-navy md:border md:border-navy/10 md:px-5 md:py-6"
            >
              {c}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-navy text-ivory">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="mb-12 font-display text-3xl md:text-5xl">
            How a commission works
          </h2>
          <ol className="grid gap-8 md:grid-cols-5 md:gap-6">
            {STEPS.map((s) => (
              <li key={s.n}>
                <p className="font-display text-3xl text-magenta">{s.n}</p>
                <h3 className="mt-3 text-lg font-medium">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/65">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:gap-16 md:px-8 md:py-24">
        <div className="md:col-span-5">
          <h2 className="font-display text-3xl text-navy md:text-4xl">
            Commission enquiry
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/70">
            Fill in the details below. When you continue, WhatsApp opens with a
            formatted message — no account, no waiting inbox.
          </p>
          <div className="relative mt-10 hidden aspect-[4/5] overflow-hidden md:block">
            <Image
              src="/assets/img-06.jpeg"
              alt="Buddha painting on easel in the studio"
              fill
              className="object-cover"
              sizes="40vw"
            />
          </div>
        </div>
        <div className="rounded-3xl bg-blush/40 p-6 md:col-span-7 md:p-10">
          <CommissionForm />
        </div>
      </section>
    </>
  );
}
