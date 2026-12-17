"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { NAV_LINKS, SITE } from "@/lib/config";
import { whatsappUrl, WA_MESSAGES } from "@/lib/whatsapp";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solidBar = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solidBar
            ? "bg-ivory shadow-[0_1px_0_rgba(28,21,18,0.08)]"
            : "bg-ivory lg:bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
          <Link href="/" className="relative z-50 flex items-center gap-3">
            <BrandLogo size="md" priority />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3.5 py-2 text-[13px] tracking-wide transition-colors ${
                    active
                      ? "text-magenta"
                      : "text-navy/75 hover:text-navy"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={whatsappUrl(WA_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-navy px-5 py-2.5 text-[13px] font-medium text-ivory transition-colors hover:bg-magenta"
            >
              Let&apos;s Create Together
            </a>
          </div>

          <button
            type="button"
            className="relative z-50 inline-flex size-11 items-center justify-center rounded-full border border-navy/20 bg-ivory text-navy lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      {/* Mobile menu — sibling overlay so it stays fully opaque */}
      <div
        className={`fixed inset-0 z-40 bg-ivory transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col px-6 pb-10 pt-24">
          <p className="mb-6 text-xs tracking-[0.2em] text-navy/50 uppercase">
            {SITE.tagline}
          </p>
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-navy/10 py-4 font-display text-3xl text-navy"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href={whatsappUrl(WA_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center justify-center rounded-full bg-magenta px-6 py-4 text-sm font-medium text-white"
            onClick={() => setOpen(false)}
          >
            Let&apos;s Create Together
          </a>
        </div>
      </div>
    </>
  );
}
