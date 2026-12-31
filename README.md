# anamorphick.com

The ANAMORPHICK studio site: Studio (commissions), Films (48-hour drops), Photography (The Vernaculars), Shop, The Bench, Journal, Channels. English at `/`, Japanese at `/ja/`.

**Stack:** Astro 7 (static) on Cloudflare Pages · Shopify Storefront API for the shop · Kit for the Dispatch · Resend for enquiries · Pages Functions in `functions/api`.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
npm test
```

## Where things live

| What | Where |
| --- | --- |
| All copy, films, work, surveys, products, gear, posts | `src/data/content.ts` |
| UI strings (EN/JA) and path helpers | `src/i18n/ui.ts` |
| Pages (one file serves both languages) | `src/pages/[...lang]/` |
| Design system | `src/styles/anamorphick.css` (editorial base) + `src/styles/studio.css` |
| Menu, search, cart, forms, countdowns | `public/scripts/anamorphick.js` |
| Shopify (build-time prices/availability) | `src/lib/shopify.ts` |
| Forms | `functions/api/subscribe.ts` (Kit), `functions/api/enquiry.ts` (Resend) |
| Redirects / headers | `public/_redirects`, `public/_headers` |

Anything marked `placeholder: true` or `TODO` in `content.ts` needs real copy, prices or assets. Japanese copy is a first draft and needs a native review.

## Deploy (Cloudflare Pages)

1. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → this repo.
2. Framework preset **Astro**, build `npm run build`, output `dist`, env `NODE_VERSION=22`.
3. Add the variables from `.env.example` (all optional: without them the shop shows "checkout opens at launch" and forms say sign-ups open at launch).
4. Every branch gets a preview URL. The custom domain moves from Pressable only at launch.

## Shop

Create products in Shopify with handles matching `content.ts` (`first-light-print`, `vertigo-technicolor-lut`, …), install the Headless channel, and copy its public Storefront token into `PUBLIC_SHOPIFY_STOREFRONT_TOKEN`. Prices, availability and variant ids then come from Shopify at build; checkout is Shopify's. Use the Shopify "Digital Downloads" app for LUTs.

## Film rentals

Set `rentalUrl` on a film to its rushes (or other) rental link and the ticket button becomes "Rent for 48 hours". Until then it collects notify-me sign-ups.
