export const storeConfig = {
  /** Flip to true only once real prices are entered in src/data/products.ts. */
  pricingEnabled: false,
  currency: "INR",
  /** Set to a real hosted checkout URL to enable the checkout button. */
  checkoutUrl: null as string | null,
  /** TODO: the size chart in products.ts is placeholder data. Set false once replaced. */
  sizeGuideIsSample: true,
  /** TODO: add a real support address. Contact links stay hidden while null. */
  supportEmail: null as string | null,
  /** TODO: add real profile URLs. Unset entries are not rendered. */
  social: { Instagram: null, TikTok: null, Pinterest: null } as Record<string, string | null>,
  // TODO: add /privacy and /terms pages with real policy text before selling anything.
};

export function formatPrice(priceInCents: number | null): string {
  if (!storeConfig.pricingEnabled || priceInCents === null) return "Concept edition · Price TBA";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: storeConfig.currency }).format(priceInCents / 100);
}
