/**
 * Verified studio content scraped from Art Planet / InBidz partner slides.
 * Do not invent awards, prices, or unverified contact details beyond these facts.
 */

export const ARTIST = {
  name: "Roshani Sahu",
  title: "Artist & art educator · Founder, Art Planet",
  shortBio:
    "Artist, educator and the creative mind behind Art Planet, her studio in Durg, Chhattisgarh.",
  quote:
    "Together with my team, we try to make every occasion and every space special and beautiful.",
  roles: [
    {
      title: "Educator",
      detail: "Guest Lecturer, teaching art at college.",
    },
    {
      title: "Muralist",
      detail: "Wall paintings and giant rangoli art.",
    },
    {
      title: "Painter",
      detail: "Portraits, landscapes and resin art.",
    },
  ],
} as const;

export const STUDIO = {
  name: "Art Planet",
  tagline: "Paintings · Wall Art · Murals",
  location: "Durg, Chhattisgarh",
  locationNote: "Durg, Chhattisgarh · Connect with InBidz to enquire",
  partnershipLabel: "InBidz Partners",
  partnershipTitle: "InBidz Partner Studio",
  instagramHandle: "@artplanet156",
} as const;

export const SERVICE_GROUPS = {
  studio: {
    title: "In the studio",
    items: [
      "Customised paintings",
      "Wall paintings & murals",
      "Resin art",
    ],
  },
  celebrations: {
    title: "For celebrations",
    items: [
      "Bridal mehndi & makeup",
      "Designer rangoli",
      "Gift hampers & packing",
    ],
  },
} as const;

export const GALLERY_COPY = {
  eyebrow: "Selected Works",
  title: "A World of Art",
  subtitle: "Paintings, portraits & rangoli by Roshani Sahu",
  footer: "Art Planet · Durg",
} as const;

export const CTA_COPY = {
  eyebrow: "Work with Roshani",
  title: "Art for every space & occasion",
  support:
    "Whether you need a custom painting for your home or creative services for a celebration — Art Planet is ready to create with you.",
} as const;
