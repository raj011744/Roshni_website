"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { X } from "lucide-react";
import {
  ARTWORK,
  GALLERY_FILTERS,
  type Artwork,
  type ArtworkCategory,
} from "@/lib/artwork";
import { whatsappUrl, WA_MESSAGES } from "@/lib/whatsapp";

type Props = {
  items?: Artwork[];
  showFilters?: boolean;
  limit?: number;
  className?: string;
};

export function ArtworkGallery({
  items = ARTWORK,
  showFilters = true,
  limit,
  className = "",
}: Props) {
  const [filter, setFilter] = useState<ArtworkCategory | "all">("all");
  const [active, setActive] = useState<Artwork | null>(null);

  const filtered = useMemo(() => {
    let list =
      filter === "all"
        ? items
        : items.filter((a) => a.categories.includes(filter));
    if (limit) list = list.slice(0, limit);
    return list;
  }, [filter, items, limit]);

  return (
    <div className={className}>
      {showFilters ? (
        <div className="mb-8 flex flex-wrap gap-2">
          {GALLERY_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-2 text-xs tracking-wide transition-colors ${
                filter === f.id
                  ? "bg-navy text-ivory"
                  : "bg-blush/70 text-navy hover:bg-blush"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      ) : null}

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((art, i) => (
          <button
            key={art.id}
            type="button"
            onClick={() => setActive(art)}
            className="group mb-4 block w-full break-inside-avoid overflow-hidden text-left focus-visible:outline-none"
          >
            <div className="relative overflow-hidden bg-blush/40">
              <Image
                src={art.src}
                alt={art.alt}
                width={800}
                height={art.aspect === "wide" ? 500 : 1000}
                className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                loading={i < 6 ? "eager" : "lazy"}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
              <p className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 text-sm text-ivory opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                {art.label}
              </p>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-charcoal/60">
          No artworks in this category yet.
        </p>
      ) : null}

      {active ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-ivory hover:bg-white/20"
            aria-label="Close preview"
            onClick={() => setActive(null)}
          >
            <X className="size-5" />
          </button>
          <div
            className="relative max-h-[88vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={active.src}
              alt={active.alt}
              width={1400}
              height={1400}
              className="mx-auto max-h-[72vh] w-auto object-contain"
              sizes="90vw"
              priority
            />
            <div className="mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-xl text-ivory">{active.label}</p>
                <p className="mt-1 text-sm text-ivory/65">{active.alt}</p>
              </div>
              <a
                href={whatsappUrl(WA_MESSAGES.artworkEnquiry(active.label))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full bg-magenta px-5 py-2.5 text-sm font-medium text-white hover:bg-royal"
              >
                Enquire about similar work
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
