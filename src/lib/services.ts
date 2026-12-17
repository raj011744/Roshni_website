import { WA_MESSAGES } from "./whatsapp";

export type Service = {
  id: string;
  title: string;
  short: string;
  description: string;
  examples: string[];
  cta: string;
  waKey: keyof typeof WA_MESSAGES;
  image: string;
  imageAlt: string;
  href: string;
};

export const SERVICES: Service[] = [
  {
    id: "paintings",
    title: "Customized Paintings",
    short:
      "Personalized paintings shaped by your ideas, themes, and spaces.",
    description:
      "Personalized paintings created according to your ideas, preferences, themes, and spaces — from intimate keepsakes to statement pieces for the home.",
    examples: [
      "Portrait paintings",
      "Religious paintings",
      "Traditional artwork",
      "Decorative paintings",
      "Personalized gifts",
    ],
    cta: "Commission a Painting",
    waKey: "painting",
    image: "/assets/img-06.jpeg",
    imageAlt: "Framed Buddha painting with lotus on a studio easel",
    href: "/services#paintings",
  },
  {
    id: "murals",
    title: "Wall Art and Murals",
    short: "Transform blank walls into expressive artistic spaces.",
    description:
      "Transform blank walls into expressive artistic spaces — for homes, commercial interiors, and institutional settings.",
    examples: [
      "Home wall paintings",
      "Commercial murals",
      "Institutional wall art",
      "Decorative wall designs",
      "Custom thematic murals",
    ],
    cta: "Discuss a Wall Project",
    waKey: "mural",
    image: "/assets/img-22.jpeg",
    imageAlt: "Warli folk art painted into a built-in wall shelving installation",
    href: "/services#murals",
  },
  {
    id: "resin",
    title: "Resin Art",
    short: "Customized resin creations with artistic detail and personal meaning.",
    description:
      "Customized resin creations with artistic details and personalized designs — keepsakes, décor, and gifts made uniquely for you.",
    examples: [
      "Resin nameplates",
      "Personalized keepsakes",
      "Decorative resin products",
      "Floral resin creations",
      "Customized resin gifts",
    ],
    cta: "Explore Resin Creations",
    waKey: "resin",
    image: "/assets/img-16.jpeg",
    imageAlt: "Collection of customized resin gifts and keepsakes",
    href: "/services#resin",
  },
  {
    id: "portraits",
    title: "Portrait Commissions",
    short: "Turn meaningful photographs and memories into personalized artwork.",
    description:
      "Turn meaningful photographs and memories into personalized artwork — painted or drawn with care for likeness and emotion.",
    examples: [
      "Oil and acrylic portraits",
      "Charcoal and pencil sketches",
      "Couple and family portraits",
      "Gift portraits",
    ],
    cta: "Request a Portrait",
    waKey: "portrait",
    image: "/assets/img-19.jpeg",
    imageAlt: "Classical painted portrait of a woman holding red roses",
    href: "/services#portraits",
  },
  {
    id: "rangoli",
    title: "Designer Rangoli",
    short:
      "Artistic floor designs for festivals, celebrations, and institutions.",
    description:
      "Artistic floor designs for festivals, celebrations, institutions, and special occasions — including large-scale figurative and thematic works.",
    examples: [
      "Festival rangoli",
      "Wedding floor art",
      "Institutional large-scale designs",
      "Portrait rangoli",
      "Traditional motifs",
    ],
    cta: "Book a Rangoli Project",
    waKey: "rangoli",
    image: "/assets/img-15.jpeg",
    imageAlt: "Circular designer rangoli with lotus, peacocks, and mirror accents",
    href: "/services#rangoli",
  },
  {
    id: "gifting",
    title: "Customized Gifts and Hampers",
    short: "Personalized gifting for celebrations that deserve something unique.",
    description:
      "Personalized gifting solutions thoughtfully assembled for birthdays, anniversaries, weddings, festivals, and corporate occasions.",
    examples: [
      "Birthdays",
      "Anniversaries",
      "Weddings",
      "Rakhi",
      "Baby celebrations",
      "Corporate gifting",
    ],
    cta: "Customize Your Gift",
    waKey: "gifting",
    image: "/assets/img-18.jpeg",
    imageAlt: "Assortment of customized gift hampers",
    href: "/services#gifting",
  },
  {
    id: "mehndi",
    title: "Bridal Mehndi",
    short:
      "Wedding and festive mehndi with the support of a dedicated creative team.",
    description:
      "Professional bridal and festive mehndi delivered with the support of Roshani’s dedicated team — designed for the occasion and the person.",
    examples: [
      "Bridal mehndi",
      "Festive mehndi",
      "Guest mehndi",
    ],
    cta: "Enquire for Your Occasion",
    waKey: "mehndi",
    image: "",
    imageAlt: "",
    href: "/services#mehndi",
  },
  {
    id: "makeup",
    title: "Makeup Services",
    short: "Makeup for weddings and celebrations, delivered with care.",
    description:
      "Professional makeup services for weddings and festive occasions, coordinated with Art Planet’s celebration offerings.",
    examples: [
      "Bridal makeup",
      "Festive makeup",
      "Occasion makeup",
    ],
    cta: "Enquire for Your Occasion",
    waKey: "makeup",
    image: "",
    imageAlt: "",
    href: "/services#makeup",
  },
  {
    id: "wedding",
    title: "Wedding and Festival Decorations",
    short:
      "Integrated creative services for celebrations that need a full artistic touch.",
    description:
      "Integrated artistic services for celebrations — rangoli, personalized gifting, decorative artwork, mehndi, and makeup — planned together.",
    examples: [
      "Rangoli and floor art",
      "Personalized gifting",
      "Decorative artwork",
      "Mehndi and makeup",
    ],
    cta: "Plan Your Celebration",
    waKey: "wedding",
    image: "/assets/img-13.jpeg",
    imageAlt: "Portrait-style Radha Krishna rangoli for celebrations",
    href: "/services#wedding",
  },
];
