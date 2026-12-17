"use client";

import { MessageCircle } from "lucide-react";
import { whatsappUrl, WA_MESSAGES } from "@/lib/whatsapp";

type Props = {
  message?: string;
  className?: string;
  label?: string;
  variant?: "primary" | "secondary" | "ghost" | "dark" | "floating";
};

const variants: Record<NonNullable<Props["variant"]>, string> = {
  primary:
    "bg-magenta text-white hover:bg-navy shadow-[0_8px_24px_-8px_rgba(181,42,117,0.55)]",
  secondary:
    "bg-navy text-ivory hover:bg-royal shadow-[0_8px_24px_-8px_rgba(23,35,75,0.4)]",
  ghost:
    "bg-transparent text-navy border border-navy/25 hover:border-magenta hover:text-magenta",
  dark: "bg-ivory text-navy hover:bg-blush",
  floating:
    "fixed bottom-5 right-5 z-50 rounded-full bg-[#25D366] text-white shadow-[0_12px_32px_-8px_rgba(37,211,102,0.55)] hover:scale-105 p-4",
};

export function WhatsAppButton({
  message = WA_MESSAGES.general,
  className = "",
  label = "Enquire on WhatsApp",
  variant = "primary",
}: Props) {
  if (variant === "floating") {
    return (
      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={`${variants.floating} transition-transform duration-300 ${className}`}
      >
        <MessageCircle className="size-6" strokeWidth={1.75} />
      </a>
    );
  }

  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300 ${variants[variant]} ${className}`}
    >
      <MessageCircle className="size-4" strokeWidth={1.75} />
      {label}
    </a>
  );
}
