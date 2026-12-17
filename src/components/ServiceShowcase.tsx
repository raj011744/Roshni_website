import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, type Service } from "@/lib/services";
import { WA_MESSAGES, whatsappUrl } from "@/lib/whatsapp";

type Props = {
  services?: Service[];
  detailed?: boolean;
};

export function ServiceShowcase({
  services = SERVICES,
  detailed = false,
}: Props) {
  return (
    <div className="space-y-20 md:space-y-28">
      {services.map((service, index) => {
        const reverse = index % 2 === 1;
        const message =
          typeof WA_MESSAGES[service.waKey] === "string"
            ? (WA_MESSAGES[service.waKey] as string)
            : WA_MESSAGES.general;

        return (
          <article
            key={service.id}
            id={service.id}
            className="scroll-mt-28 grid items-center gap-8 md:grid-cols-12 md:gap-12"
          >
            <div
              className={`md:col-span-7 ${reverse ? "md:order-2" : "md:order-1"}`}
            >
              {service.image ? (
                <div className="relative aspect-[4/3] overflow-hidden bg-blush/40 md:aspect-[5/4]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 58vw"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] items-end bg-gradient-to-br from-blush to-navy/10 p-8 md:aspect-[5/4]">
                  <p className="font-display text-2xl text-navy/40 md:text-3xl">
                    {service.title}
                  </p>
                </div>
              )}
            </div>

            <div
              className={`md:col-span-5 ${reverse ? "md:order-1" : "md:order-2"}`}
            >
              <h3 className="font-display text-3xl text-navy md:text-4xl">
                {service.title}
              </h3>
              <p className="mt-4 leading-relaxed text-charcoal/75">
                {detailed ? service.description : service.short}
              </p>

              {detailed ? (
                <ul className="mt-6 space-y-2">
                  {service.examples.map((ex) => (
                    <li
                      key={ex}
                      className="flex items-start gap-2 text-sm text-charcoal/80"
                    >
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-magenta" />
                      {ex}
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-8 flex flex-wrap gap-3">
                {!detailed ? (
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-royal hover:text-magenta"
                  >
                    Explore service
                    <ArrowUpRight className="size-4" />
                  </Link>
                ) : null}
                <a
                  href={whatsappUrl(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-magenta"
                >
                  {service.cta}
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
