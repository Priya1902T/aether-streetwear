# Floating Garment® — Next.js / React / Three.js

A fashion-editorial storefront built to closely recreate the supplied **Floating Garment / Orbit Hoodie** screenshot. Includes the isolated original hoodie image, an animated Three.js hero, working colourway controls, cinematic scroll transitions, responsive layout, collection section, and a local shopping-bag interaction.

## Run locally

Requires Node.js 20.9+ (Node.js 22 recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For production:

```bash
npm run build
npm start
```

For a **static, offline visual preview** of the first screen, open `preview.html`. The real animated application runs through Next.js as instructed above.

## Main files

- `src/data/products.ts` — catalog: prices (`priceInCents`), fabric specs, size chart, colourways.
- `src/config/store.ts` — currency, `pricingEnabled`, `checkoutUrl`, `supportEmail`, social links, sample size-chart flag.
- `src/lib/newsletter.ts` — set `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` to collect emails; without it nothing is sent.
- `src/app/` — home, `/shop`, `/product/[slug]`, `/size-guide`, `/support`.
- `src/components/canvasui/` — Canvas UI source (MIT + Commons Clause), from the registry in `components.json`.
- `src/components/home/` — the scroll sections; the 3D camera script is at the top of `components/three/HoodieCanvas.tsx`.
- `src/components/Motion.tsx` — reveals and parallax on every page, via `data-*` attributes.
- `src/components/effects/` — where each effect is used, and its plain-HTML fallback. `NEXT_PUBLIC_FORCE_EFFECTS=0` turns them off.

## Notes

- Only the Midnight hoodie has been photographed. Other colours are CSS/shader previews, and the extra product views are crops.
- The bag is stored in the browser. There is no checkout, payment, account or inventory backend.
- Cloth, Magnify and Peel need HTML-in-Canvas (recent desktop Chrome). Other browsers get the fallbacks.
