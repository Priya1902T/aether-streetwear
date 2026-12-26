export const HOODIE_IMAGE = "/assets/orbit-hoodie.png";

export type Colorway = {
  id: string;
  name: string;
  hex: string;
  images: string[];
  /** CSS filter used to simulate colours that have not been photographed. */
  filter: string;
  photographed: boolean;
  available: boolean;
};

export type Size = { label: string; value: string; inStock: boolean; chestCm: number | null; lengthCm: number | null; shoulderCm: number | null };

export type Product = {
  slug: string;
  styleCode: string;
  name: string;
  category: "Hoodies" | "Shrugs" | "Layering";
  edition: string;
  tagline: string;
  description: string;
  /** ENTER REAL PRICE HERE (in paise), then set pricingEnabled in src/config/store.ts. */
  priceInCents: number | null;
  colorways: Colorway[];
  sizes: Size[];
  fitNotes: string[];
  /** ENTER REAL FABRIC SPECS HERE. */
  fabric: { composition: string | null; weightGsm: number | null; care: string[] };
  details: string[];
  shippingReturnsNote: string;
};

export const specPlaceholders = "Specification coming soon";

// Only the Midnight hoodie has been photographed. Still needed: back view, hood lining,
// cuff and seam macro, on-body fit, and real shots of every other colour.
const colorway = (id: string, name: string, hex: string, filter: string, photographed = false): Colorway => ({
  id, name, hex, filter, photographed, images: [HOODIE_IMAGE], available: true,
});

// The 3D stage indexes this list: 0 Midnight, 1 Stone, 3 Moss.
const COLORS = [
  colorway("midnight", "Midnight", "#17191a", "none", true),
  colorway("stone", "Stone", "#c9c5bf", "grayscale(1) contrast(.4) brightness(1.8) sepia(.12)"),
  colorway("espresso", "Espresso", "#322115", "brightness(1.6) sepia(1) saturate(1.1) brightness(.8)"),
  colorway("moss", "Moss", "#53634e", "brightness(1.8) sepia(1) hue-rotate(50deg) saturate(.55) brightness(.8)"),
  colorway("plum", "Plum", "#3d2c3a", "brightness(1.7) sepia(1) hue-rotate(260deg) saturate(.55) brightness(.75)"),
];

/** Colours shown as their own cards on the home and shop pages. */
export const FEATURED_COLORS = ["midnight", "stone", "moss"];

const sample = (label: string, chestCm: number, lengthCm: number, shoulderCm: number): Size => ({
  label, value: label.toLowerCase(), inStock: true, chestCm, lengthCm, shoulderCm,
});

export const products: Product[] = [
  {
    slug: "orbit-hoodie",
    styleCode: "FG—01",
    name: "Orbit Hoodie",
    category: "Hoodies",
    edition: "Signature edition",
    tagline: "Weightless comfort.",
    description: "A modern essential crafted for all-day comfort, structure and style.",
    priceInCents: null,
    colorways: COLORS,
    // Sample measurements (see sizeGuideIsSample in src/config/store.ts).
    sizes: [sample("XS", 112, 66, 56), sample("S", 118, 68, 58), sample("M", 124, 70, 60), sample("L", 130, 72, 62), sample("XL", 136, 74, 64), sample("XXL", 142, 76, 66)],
    fitNotes: ["Designed as a relaxed, oversized silhouette.", "Prefer a closer fit? Consider one size down."],
    fabric: { composition: null, weightGsm: null, care: ["Care instructions coming soon."] },
    details: ["Roomy hood with contrast lime lining", "Lime piping down the sleeve", "Chest star mark", "Front pouch pocket", "Drawcord hood"],
    shippingReturnsNote: "This is a concept storefront. Nothing can be ordered or shipped yet.",
  },
];

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const getRelatedProducts = (slug: string, limit: number) => products.filter((p) => p.slug !== slug).slice(0, limit);
export const getColorway = (product: Product, id: string | undefined) =>
  product.colorways.find((c) => c.id === id) ?? product.colorways[0];
