export type ArtworkCategory =
  | "paintings"
  | "portraits"
  | "wall-art"
  | "murals"
  | "resin"
  | "traditional"
  | "personalized"
  | "rangoli"
  | "gifting";

export type Artwork = {
  id: string;
  src: string;
  alt: string;
  categories: ArtworkCategory[];
  /** Short label for gallery — descriptive only, not fabricated titles */
  label: string;
  aspect?: "portrait" | "landscape" | "square" | "wide";
};

export const GALLERY_FILTERS: { id: ArtworkCategory | "all"; label: string }[] =
  [
    { id: "all", label: "All" },
    { id: "paintings", label: "Paintings" },
    { id: "portraits", label: "Portraits" },
    { id: "wall-art", label: "Wall Art" },
    { id: "murals", label: "Murals" },
    { id: "resin", label: "Resin Art" },
    { id: "traditional", label: "Traditional Art" },
    { id: "personalized", label: "Personalized" },
    { id: "rangoli", label: "Rangoli" },
    { id: "gifting", label: "Gifting" },
  ];

/**
 * Visually audited artwork from the studio asset folder.
 * Categories assigned by inspecting image content — not filenames alone.
 */
export const ARTWORK: Artwork[] = [
  {
    id: "couple-portrait",
    src: "/assets/img-01.jpeg",
    alt: "Hand-painted portrait of a couple in traditional attire",
    categories: ["paintings", "portraits"],
    label: "Couple portrait commission",
    aspect: "portrait",
  },
  {
    id: "ganesha-ink",
    src: "/assets/img-02.jpeg",
    alt: "Detailed black ink drawing of Lord Ganesha",
    categories: ["paintings", "traditional"],
    label: "Ganesha ink drawing",
    aspect: "portrait",
  },
  {
    id: "autumn-landscape",
    src: "/assets/img-03.jpeg",
    alt: "Landscape painting of cottages by a stream in autumn foliage",
    categories: ["paintings"],
    label: "Autumn landscape painting",
    aspect: "landscape",
  },
  {
    id: "buddha-monk",
    src: "/assets/img-04.jpeg",
    alt: "Blue-toned Buddha face painting with a monk figure",
    categories: ["paintings", "traditional"],
    label: "Buddha painting",
    aspect: "portrait",
  },
  {
    id: "rangoli-deities",
    src: "/assets/img-05.jpeg",
    alt: "Figurative rangoli depicting Hindu deities in colored powder",
    categories: ["rangoli", "traditional"],
    label: "Figurative rangoli",
    aspect: "portrait",
  },
  {
    id: "buddha-lotus",
    src: "/assets/img-06.jpeg",
    alt: "Framed Buddha painting with lotus flower on a studio easel",
    categories: ["paintings", "traditional"],
    label: "Buddha with lotus",
    aspect: "portrait",
  },
  {
    id: "institutional-floor",
    src: "/assets/img-07.jpeg",
    alt: "Large painted geometric floor installation with floral motifs",
    categories: ["rangoli", "murals"],
    label: "Large-scale floor installation",
    aspect: "square",
  },
  {
    id: "rangoli-family",
    src: "/assets/img-08.jpeg",
    alt: "Detailed rangoli scene with Parvati, Shiva, and Ganesha",
    categories: ["rangoli", "traditional"],
    label: "Mythological rangoli",
    aspect: "landscape",
  },
  {
    id: "institutional-rangoli-wip",
    src: "/assets/img-09.jpeg",
    alt: "Artists creating a large multi-panel institutional rangoli in a hall",
    categories: ["rangoli"],
    label: "Institutional rangoli in progress",
    aspect: "wide",
  },
  {
    id: "institutional-rangoli",
    src: "/assets/img-10.jpeg",
    alt: "Completed large circular institutional rangoli with thematic panels",
    categories: ["rangoli"],
    label: "Large-scale institutional rangoli",
    aspect: "wide",
  },
  {
    id: "institutional-rangoli-team",
    src: "/assets/img-11.jpeg",
    alt: "Creative team working on a large circular floor artwork",
    categories: ["rangoli"],
    label: "Team executing large rangoli",
    aspect: "wide",
  },
  {
    id: "radha-krishna-rangoli",
    src: "/assets/img-12.jpeg",
    alt: "Rangoli of Radha and Krishna as children on a patio floor",
    categories: ["rangoli", "traditional"],
    label: "Radha Krishna rangoli",
    aspect: "portrait",
  },
  {
    id: "radha-krishna-portrait-rangoli",
    src: "/assets/img-13.jpeg",
    alt: "Portrait-style rangoli of Radha and Krishna signed by Roshani",
    categories: ["rangoli", "portraits", "traditional"],
    label: "Portrait rangoli",
    aspect: "landscape",
  },
  {
    id: "makar-sankranti-rangoli",
    src: "/assets/img-14.jpeg",
    alt: "Festival rangoli portrait for Makar Sankranti with kites",
    categories: ["rangoli", "portraits"],
    label: "Festival portrait rangoli",
    aspect: "portrait",
  },
  {
    id: "peacock-lotus-rangoli",
    src: "/assets/img-15.jpeg",
    alt: "Circular designer rangoli with lotus, peacocks, and mirror accents",
    categories: ["rangoli"],
    label: "Designer lotus rangoli",
    aspect: "square",
  },
  {
    id: "resin-collection",
    src: "/assets/img-16.jpeg",
    alt: "Collection of customized resin gifts, lamps, and keepsakes",
    categories: ["resin", "gifting", "personalized"],
    label: "Resin gift collection",
    aspect: "square",
  },
  {
    id: "photo-rakhi",
    src: "/assets/img-17.jpeg",
    alt: "Personalized resin Rakhi with embedded photograph and gold leaf",
    categories: ["resin", "personalized", "gifting"],
    label: "Personalized resin Rakhi",
    aspect: "square",
  },
  {
    id: "gift-hampers",
    src: "/assets/img-18.jpeg",
    alt: "Assortment of customized gift hampers for celebrations",
    categories: ["gifting", "resin"],
    label: "Customized gift hampers",
    aspect: "landscape",
  },
  {
    id: "roses-portrait",
    src: "/assets/img-19.jpeg",
    alt: "Painted portrait of a woman holding red roses",
    categories: ["paintings", "portraits"],
    label: "Portrait with roses",
    aspect: "portrait",
  },
  {
    id: "artist-gallery",
    src: "/assets/img-20.jpeg",
    alt: "Roshani Sahu standing beside a wall of her original artworks",
    categories: ["paintings", "portraits", "traditional"],
    label: "Studio exhibition view",
    aspect: "landscape",
  },
  {
    id: "artist-at-work",
    src: "/assets/img-21.jpeg",
    alt: "Roshani Sahu creating a large realistic rangoli portrait",
    categories: ["rangoli", "portraits"],
    label: "Artist at work",
    aspect: "landscape",
  },
  {
    id: "warli-shelving",
    src: "/assets/img-22.jpeg",
    alt: "Built-in wall shelving decorated with Warli folk art painting",
    categories: ["wall-art", "murals", "traditional"],
    label: "Warli wall installation",
    aspect: "landscape",
  },
  {
    id: "grapes-sketch",
    src: "/assets/img-23.jpeg",
    alt: "Realistic graphite sketch of grapes and an upside-down glass",
    categories: ["paintings"],
    label: "Still-life pencil study",
    aspect: "landscape",
  },
  {
    id: "man-portrait",
    src: "/assets/img-24.jpeg",
    alt: "Hand-painted portrait of a man against a blue background",
    categories: ["paintings", "portraits"],
    label: "Portrait commission",
    aspect: "portrait",
  },
  {
    id: "phone-cover",
    src: "/assets/img-25.jpeg",
    alt: "Hand-painted phone cover featuring Hanuman",
    categories: ["personalized", "traditional"],
    label: "Custom painted phone cover",
    aspect: "portrait",
  },
  {
    id: "child-sketch",
    src: "/assets/img-26.jpeg",
    alt: "Charcoal portrait sketch of a young child wearing glasses",
    categories: ["portraits", "paintings"],
    label: "Child portrait sketch",
    aspect: "portrait",
  },
  {
    id: "swans",
    src: "/assets/img-27.jpeg",
    alt: "Framed painting of two blue swans forming a heart shape",
    categories: ["paintings"],
    label: "Swan painting",
    aspect: "portrait",
  },
];

/**
 * Homepage hero: Radha–Krishna portrait rangoli.
 * Clearest, most gallery-ready finished piece — strong faces, color, signature.
 */
export const HERO_ARTWORK = ARTWORK.find(
  (a) => a.id === "radha-krishna-portrait-rangoli",
)!;
export const ARTIST_PORTRAIT = "/assets/img-20.jpeg";
export const ARTIST_AT_WORK = "/assets/img-21.jpeg";
/** Cropped from InBidz partner slide — Roshani portrait */
export const ARTIST_PORTRAIT_STUDIO = "/assets/roshani-portrait-circle.jpg";

/**
 * Homepage gallery — best-fit picks for first impression (composition + clarity).
 */
export const HOME_GALLERY_IDS = [
  "buddha-lotus",
  "peacock-lotus-rangoli",
  "roses-portrait",
  "artist-gallery",
  "institutional-rangoli",
  "gift-hampers",
  "resin-collection",
  "warli-shelving",
  "artist-at-work",
  "couple-portrait",
  "child-sketch",
  "phone-cover",
] as const;

/** Homepage-only service image overrides (does not change /services page). */
export const HOME_SERVICE_IMAGES: Record<
  string,
  { image: string; imageAlt: string }
> = {
  paintings: {
    image: "/assets/img-06.jpeg",
    imageAlt: "Framed Buddha painting with lotus on a studio easel",
  },
  murals: {
    image: "/assets/img-22.jpeg",
    imageAlt: "Warli folk art painted into architectural wall shelving",
  },
  resin: {
    image: "/assets/img-16.jpeg",
    imageAlt: "Customized resin gifts and keepsakes",
  },
  portraits: {
    image: "/assets/img-19.jpeg",
    imageAlt: "Painted portrait of a woman with red roses",
  },
  rangoli: {
    image: "/assets/img-15.jpeg",
    imageAlt: "Circular designer rangoli with lotus, peacocks, and mirrors",
  },
  gifting: {
    image: "/assets/img-18.jpeg",
    imageAlt: "Customized celebration gift hampers",
  },
  wedding: {
    image: "/assets/img-10.jpeg",
    imageAlt: "Large-scale institutional celebration rangoli",
  },
};
export const LOGO_ART_PLANET = "/assets/logo-art-planet.png";
export const LOGO_INBIDZ = "/assets/logo-inbidz.svg";
