# Queen Sugar and Crafts

Cake exhibition and custom order inquiry site. Next.js (App Router), TypeScript, Tailwind v4, Framer Motion, Zustand.

v1 takes orders by WhatsApp message or a Formspree email form. There is no online payment (planned for v2).

## Run

    npm install
    cp .env.example .env.local   # then edit the values
    npm run dev

Checks: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`.

## Configuration

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number, international format, digits only (e.g. `447123456789`) |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Your Formspree form URL (`https://formspree.io/f/...`) |

These are inlined at build time. After changing them on Vercel (Project Settings > Environment Variables), redeploy.
If a value is missing or invalid, the matching button is disabled with a note.
In Formspree, restrict allowed domains to your site to reduce spam.

## Your content

- Photos: `public/images/cakes/` (see its README).
- Videos: `public/videos/` (see its README). None are included yet, so the hero and craftsmanship section show photos. Keep each file under 10 MB.
- Gallery items: `src/data/catalog.ts`. Brand text, hours, address, hero and process video: `src/data/site.ts`.
- Currency is GBP and the minimum lead time is 7 days (`siteConfig.leadTimeDays`).

Prices and servings are optional per item; items without them show "Price on request".

## Legal text

The Privacy Notice (`/privacy`) is a template. Before launch, fill in `siteConfig.legal` in `src/data/site.ts` (business name, email, postal address, retention period, date) and check the wording matches what you really do. UK businesses that handle personal data may also need to pay the ICO data protection fee (ico.org.uk).

## Deploy to Vercel

Import the repo, set the two environment variables, deploy. No other settings are needed.
