# Wyze Bundle Builder

A security-system bundle builder built with React and Vite, based on a Figma design.

## Features

- 4-step accordion (cameras, plan, sensors, extra protection) with "N selected" counts and a "Next" button on the open step
- Product cards with discount badge, image, description, color chips, quantity stepper, and compare-at / active pricing
- Selected state for any product with quantity above zero
- Live review panel grouped by category, with per-line steppers, shipping, guarantee seal, financing label, total, and savings
- "Save my system for later" (stored in localStorage) and a placeholder Checkout confirmation
- Responsive layout for desktop and mobile

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

Other scripts: `npm run build` and `npm run lint`.

## Project structure

- `src/App.jsx`: main layout
- `src/components/`: Accordion, ProductCard, ReviewPanel
- `src/useBundle.js`: bundle state and price logic
- `src/data/products.json`: steps and products (badges, prices, variants, images)
- `src/assets/`: product images exported from Figma

## Decisions and trade-offs

- All content is data-driven from `products.json`; badges come from the JSON (the badge baked into the exported images was removed).
- The "as low as $19.19/mo" financing label is static, copied from the design, since the design does not define how it is calculated.
- Checkout is a placeholder that shows a confirmation message.
- Product images are loaded with Vite's `import.meta.glob`.

## Possible improvements

- Tablet layout matching the Figma tablet frame
- Compute the financing label from the total