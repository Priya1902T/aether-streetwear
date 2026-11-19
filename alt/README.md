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

- `src/app/page.tsx` — storefront structure, navigation, colour selection, bag functionality, smooth scrolling, GSAP animations.
- `src/app/globals.css` — responsive styling, reference-matched editorial layout and typography.
- `src/components/GarmentStage.tsx` — React Three Fiber / Three.js garment image mesh, shading, mouse tilt, float motion, scroll camera-feel and shader-based recolouring.
- `public/assets/orbit-hoodie.png` — transparent hoodie cut out of the supplied reference screenshot.
- `reference-target.png` — original reference for comparison.
- `extract_asset.py` — optional reproducible image extraction script (requires Python, OpenCV, Pillow; not required to run the website).

## Important notes

- **Source artwork vs full 3D**: the only visual provided is a *single screenshot*. To preserve its appearance, the hoodie is rendered as a depth-deformed, textured **3D plane** in a genuine Three.js scene (commonly called a 2.5D treatment). It floats and tilts, but does not show physically correct garment sides/back. A complete, all-angle rotating 3D hoodie would require a rigged/glTF garment model.
- **Colour selection**: custom GLSL shader retains photographed textile shadows and bright lime details while modifying other fabric colourways. Nonblack variants are stylistic simulations, not manufacturer product photographs.
- **Checkout**: the shopping bag stores local UI state, but no prices, payment, auth, inventory or backend are invented; integrate Shopify, Stripe, etc. when ready.
- **Fonts**: using Google Fonts for Bodoni Moda and Manrope, with system fallbacks. The initial font may look different when offline.
- This is frontend sample code; product text is demonstration content, and there is no commerce backend.

## Customize

Edit `COLORWAYS` in `src/components/GarmentStage.tsx`, the sections in `src/app/page.tsx`, or `--acid`, `--paper`, and font variables in `globals.css`.
