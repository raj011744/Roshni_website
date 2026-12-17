/** Central contact & brand configuration for Art Planet */

/** Digits-only international format for wa.me (+91 62635 66654) */
export const ARTIST_WHATSAPP_NUMBER = "916263566654";

export const SITE = {
  name: "Art Planet",
  founder: "Roshani Sahu",
  founderTitle: "Artist & art educator · Founder, Art Planet",
  tagline: "Paintings · Wall Art · Murals",
  partnership: "InBidz Partners",
  partnershipStudio: "InBidz Partner Studio",
  location: "Durg, Chhattisgarh",
  url: "https://artplanet.example", // update when production domain is known
  instagram: {
    artPlanet: "https://www.instagram.com/artplanet156/",
    handle: "@artplanet156",
    mehndi: "https://www.instagram.com/sonalmehndiart/",
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/commission", label: "Commission a Project" },
  { href: "/contact", label: "Contact" },
] as const;
