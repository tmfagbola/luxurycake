# Design: Queen Sugar and Crafts, Exhibition and Custom Ordering

Implements `requirements.md` (R1 to R12). The app lives in `/queen-sugar-and-crafts` at the workspace root. Next.js 16 and Tailwind v4 are the installed versions, so tokens live in `@theme` in `globals.css` (no `tailwind.config.ts`).

## 1. Architecture

Single-page App Router site. Server Components render static content; Client Components handle interaction (filtering, lightbox, drawer, video controls). There is no custom backend: the browser opens WhatsApp or POSTs directly to Formspree.

```
Browser
 ├─ app/page.tsx (Server)  ──► Hero | Exhibition | Craftsmanship | Contact | Footer
 ├─ Navbar (Client)        ──► opens Order Drawer via store
 ├─ Exhibition (Client)    ──► Lightbox (Client) ──► store.openOrder(item)
 ├─ OrderDrawer (Client)   ──► SubmitActions
 ├─ ContactSection (Client)──► SubmitActions
 └─ Zustand store (order + UI state, sessionStorage persist)

SubmitActions
 ├─ "Send via WhatsApp"      ► window.open(wa.me/<NEXT_PUBLIC_WHATSAPP_NUMBER>?text=…)
 └─ "Submit via Email Form"  ► fetch POST JSON ► NEXT_PUBLIC_FORMSPREE_ENDPOINT
```

No database or server routes. Catalog and site copy are static TypeScript modules.

## 2. Project Structure

```
.
├─ .env.example
├─ next.config.ts
├─ components.json                 # shadcn config
├─ public/
│  ├─ images/cakes/                # README.md + placeholders
│  ├─ images/hero-poster.jpg
│  └─ videos/                      # README.md (ffmpeg, size guidance)
└─ src/
   ├─ app/
   │  ├─ layout.tsx                # fonts, metadata, providers, skip link
   │  ├─ page.tsx
   │  ├─ globals.css               # CSS variable tokens
   ├─ components/
   │  ├─ ui/                       # shadcn: button, sheet, dialog, tabs, select,
   │  │                            #   calendar, popover, input, textarea, label,
   │  │                            #   radio-group, badge, sonner
   │  ├─ layout/ navbar.tsx, mobile-menu.tsx, footer.tsx, skip-link.tsx
   │  ├─ hero/ hero.tsx
   │  ├─ media/ ambient-video.tsx, media-frame.tsx, embed-player.tsx
   │  ├─ exhibition/ exhibition.tsx, filter-tabs.tsx, catalog-card.tsx, lightbox.tsx
   │  ├─ craftsmanship/ craftsmanship.tsx
   │  ├─ contact/ contact-section.tsx
   │  └─ order/ order-drawer.tsx, stepper.tsx, step-occasion.tsx, step-size-flavor.tsx,
   │            step-inspiration.tsx, step-delivery-contact.tsx, order-summary.tsx,
   │            submit-actions.tsx, confirmation.tsx
   ├─ data/ catalog.ts, site.ts, order-options.ts
   ├─ lib/ utils.ts, schemas.ts, media.ts, format.ts, order-message.ts, submit.ts, env.ts
   ├─ store/ order-store.ts
   ├─ hooks/ use-reduced-motion.ts, use-in-view.ts, use-hover-capable.ts, use-active-section.ts
   └─ types/ catalog.ts, order.ts
```

## 3. Data Model

### 3.1 Catalog (`src/types/catalog.ts`)

```ts
export const CATEGORY_IDS = ['wedding', 'celebration', 'cupcakes', 'crafts'] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export interface Category { id: CategoryId; label: string }

interface CatalogItemBase {
  id: string;                 // unique, kebab-case
  title: string;
  description: string;        // 1 to 2 sentences
  category: CategoryId;
  startingPrice: number;      // GBP, formatted with Intl.NumberFormat('en-GB')
  servings: string;           // e.g. "Serves 30-40" or "Set of 12"
  alt: string;                // accessible description
  aspect: 'portrait' | 'square' | 'landscape'; // reserves space, drives masonry
  suggestedSize?: SizeId;     // used to prefill Step 2
}

export interface ImageItem extends CatalogItemBase {
  type: 'image';
  src: string;                // "/images/cakes/xyz.jpg"
}

export type VideoSource =
  | { videoSrc: string; embedUrl?: string }   // local file ("/videos/xyz.mp4")
  | { videoSrc?: string; embedUrl: string };  // YouTube, Vimeo, Cloudinary

export type VideoItem = CatalogItemBase & { type: 'video'; poster: string } & VideoSource;

export type CatalogItem = ImageItem | VideoItem;
```

`catalog.ts` exports `categories`, `catalog`, and a `validateCatalog()` call executed at module load. It throws an error naming the item id on duplicate ids, unknown categories, or a missing poster. The check is cheap and runs at build time because the module is imported by the server-rendered page.

### 3.2 Site config (`src/data/site.ts`)

Typed `siteConfig`: brand name, tagline, currency (`GBP`), lead-time days (7), hero media (`poster`, `videoSrc?`, `embedUrl?`), craftsmanship copy and process media, contact (`instagramUrl`), hours (array of `{days, hours}`), pickup (`address`, `mapUrl`, `notes`).

### 3.3 Order options (`src/data/order-options.ts`)

`occasions`, `sizes` (`{id, label, servings, tiers}` for `6-round`, `8-round`, `2-tier`, `3-tier`), `spongeFlavors`, `fillings`, `finishes` (`buttercream`, `fondant`), all `as const` so form types derive from them.

### 3.4 Inquiry schema (`src/lib/schemas.ts`)

One zod schema per step plus a combined `inquirySchema`, shared by client and server. Types come from `z.infer`.

```ts
export const stepOccasionSchema = z.object({
  occasion: z.enum(OCCASION_IDS),
  eventDate: z.string().date()   // ISO yyyy-mm-dd
    .refine(d => isAtLeastLeadTime(d), 'Please choose a date at least N days away'),
});
export const stepSizeFlavorSchema = z.object({
  size: z.enum(SIZE_IDS), sponge: z.enum(SPONGE_IDS),
  filling: z.enum(FILLING_IDS), finish: z.enum(FINISH_IDS),
});
export const stepInspirationSchema = z.object({
  referenceItemId: z.string().optional(),
  referenceLinks: z.array(z.string().url()).max(5).default([]),
  notes: z.string().max(1000).default(''),
});
export const stepDeliverySchema = z.object({
  fulfilment: z.enum(['delivery', 'pickup']),
  address: z.string().max(300).optional(),
  name: z.string().min(2).max(100),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().regex(PHONE_RE).optional().or(z.literal('')),
  preferredContact: z.enum(['email', 'phone', 'whatsapp']).optional(),
}).superRefine(/* address required if delivery; email or phone required */);

export const inquirySchema = z.object({
  ...stepOccasionSchema.shape, ...stepSizeFlavorSchema.shape,
  ...stepInspirationSchema.shape, /* delivery fields */
});
```

Server date check uses the server clock; the client uses the same helper, so the two agree except at day boundaries. Dates are compared as calendar dates, not timestamps, to avoid timezone drift.

## 4. State Management

Zustand (`src/store/order-store.ts`) with `persist` to `sessionStorage` (`partialize` excludes UI flags).

```ts
interface OrderState {
  // UI
  isOpen: boolean;
  step: 0 | 1 | 2 | 3 | 4;           // 4 = review
  status: 'idle' | 'submitting' | 'success' | 'error';
  completedVia?: 'email' | 'whatsapp';
  errorMessage?: string;
  // Data
  draft: Partial<InquiryDraft>;
  // Actions
  openOrder(opts?: { itemId?: string }): void;
  close(): void;
  setStep(step: OrderState['step']): void;
  updateDraft(patch: Partial<InquiryDraft>): void;
  reset(): void;
  submitEmail(): Promise<void>;
  sendWhatsApp(): void;
}
```

- `openOrder({itemId})` sets `referenceItemId`, prefills `size` from `suggestedSize` only if size is empty, and goes to Step 3 if Steps 1 and 2 are already valid, otherwise to the first incomplete step. This keeps the "Inquire" flow short without skipping required fields.
- The lightbox and gallery state (active filter, active item) stays local to `Exhibition`, since nothing else needs it.
- The persist `version` and `migrate` fields are set so later schema changes do not crash on stale sessions.

## 5. Component Design

### 5.1 Layout and navigation
- `layout.tsx`: loads Playfair Display (`--font-serif`) and Plus Jakarta Sans (`--font-sans`) via `next/font/google`; sets `metadata` (title, description, Open Graph image); renders `SkipLink`, `Navbar`, `{children}`, `Footer`, `OrderDrawer`, and the `Toaster`.
- `Navbar` (Client): `fixed top-0` with `bg-[#FAF7F2]/70 backdrop-blur-md border-b border-black/5`. Links use `useActiveSection` (IntersectionObserver on `#exhibition`, `#craft`, `#contact`) to set `aria-current="location"`. Below `md`, a shadcn `Sheet` holds the menu. The "Order Inquiry" button calls `openOrder()` and shows a gold dot when a draft exists.
- `Footer` (Server): hours, pickup address with map link, Instagram link, WhatsApp button (`wa.me` URL built in `lib/media.ts`-adjacent helper `buildWhatsAppUrl`).

### 5.2 Media components
- `AmbientVideo` (Client): props `{ poster, videoSrc?, embedUrl?, priority?, controls?: 'toggle' | 'none', className }`.
  - Renders `<video autoPlay muted loop playsInline preload=… poster=…>` for local files. Renders `EmbedPlayer` for embeds.
  - Skips autoplay when `useReducedMotion()` is true or `navigator.connection?.saveData` is true.
  - On `error`, sets `failed` and renders the poster `next/image` only.
  - Pause/play and mute buttons (`aria-pressed`); both are hidden for the embed case.
  - Below-the-fold instances defer `src` assignment until in view (`useInView`).
- `EmbedPlayer`: `parseEmbedUrl()` in `lib/media.ts` converts YouTube/Vimeo/Cloudinary URLs to safe embed URLs and returns `null` for any other host (allow-list). Uses `youtube-nocookie.com`. Iframe has `title`, `loading="lazy"`, and `allow="autoplay; fullscreen; picture-in-picture"` only when needed.
- `MediaFrame`: shared aspect-ratio wrapper with a rounded border and a soft gold inner outline, giving the "gallery frame" look.

### 5.3 Hero
Full-bleed editorial layout. Mobile: video fills a 85svh frame, text overlaid on a bottom gradient (`from-[#2C221E]/70`). Desktop: a 12-column split, with text on the left over cream and an arch-shaped video frame on the right. Headline in serif, with a thin gold rule. CTAs: primary "Request Custom Order" (espresso fill), secondary "Explore Exhibition" (outline, scrolls via anchor `#exhibition`). The poster image uses `priority` and `fill` with `sizes="100vw"`. Staggered Framer Motion fade-up on load, disabled for reduced motion.

### 5.4 Exhibition
- `Exhibition` holds `activeCategory` and `activeItemId`. Filtering is a pure `useMemo` over `catalog`.
- `FilterTabs` uses shadcn `Tabs` (Radix): arrow-key navigation and `role="tablist"` come built in. Tabs scroll horizontally on small screens.
- Layout: CSS columns (`columns-1 sm:columns-2 lg:columns-3 gap-6`) with `break-inside-avoid` cards. Card media ratio comes from `aspect` (`4/5`, `1/1`, `4/3`), so there is no layout shift. Framer Motion `layout` is not used with CSS columns (it jitters); instead, each card uses `AnimatePresence` with fade and a small y-translate, keyed by id.
- `CatalogCard`: media is a `<button>` (opens Lightbox) with `aria-label="View {title}"`. The inquire button is a sibling, not nested in the media button, avoiding invalid interactive nesting. Image zoom: `group-hover:scale-105 transition-transform duration-700` inside `overflow-hidden`. Video: poster image plus Lucide `Play` badge; on `useHoverCapable()` the `<video>` mounts on `pointerenter`, plays muted, and unmounts on `pointerleave` (nothing downloads until the user hovers).
- `Lightbox`: shadcn `Dialog` (Radix) with a full-viewport content class. Layout: media area (`object-contain` on a dark espresso backdrop) and a details panel (stacked on mobile, side panel on `lg`). Prev/next buttons and `ArrowLeft/ArrowRight` handlers operate on the filtered list. Video items render `<video controls playsInline autoPlay? poster>` and are keyed by id so navigation unmounts and stops playback. "Inquire" closes the lightbox, then calls `openOrder({itemId})`. The high-res image uses `next/image` with `sizes="(min-width:1024px) 70vw, 100vw"`, `quality={85}`.

### 5.5 Craftsmanship
Two-column editorial layout on `lg`: left column has an eyebrow, serif heading, story paragraph, and a list of three to four "pillars" (ingredients, handmade detail, and so on) with Lucide icons. The right column has `MediaFrame` containing `AmbientVideo` (with controls) for the process video, or a still image with caption when no video is configured. Offset overlapping frames and a pull quote give the editorial feel.

### 5.6 Order Drawer
- shadcn `Sheet side="right"`: `w-full sm:max-w-lg`. `SheetTitle` and `SheetDescription` provide the accessible name.
- `Stepper`: ordered list `Step 1 of 4`, with `aria-current="step"`; announces step changes through a visually hidden `aria-live="polite"` region.
- Forms use `react-hook-form` with `zodResolver` per step, initialized from `draft`. `Next` runs `trigger()`; valid values go to `updateDraft`, then `setStep(step+1)`. Using one RHF instance per step keeps validation scoped and simple.
- Date picker: shadcn `Calendar` (react-day-picker) in a `Popover`, with `disabled={{ before: minDate }}`. The value is stored as `yyyy-mm-dd` built from local date parts (no `toISOString`, which shifts days across timezones).
- Step 3 reference: shows a thumbnail card of the chosen item with "Change" (opens a small `Select` listing the catalog) and "Remove".
- Review (`OrderSummary`): definition list grouped by step, each with an "Edit" button that calls `setStep(n)`. Shows the reference item thumbnail, if any. `SubmitActions` sits below it.
- `Confirmation`: shown after a successful Formspree submit. It shows a thank-you, the summary, the WhatsApp follow-up link, and "Close". The draft is cleared on success.

### 5.7 Submission (`lib/order-message.ts`, `lib/submit.ts`, `lib/env.ts`)

**Env (`lib/env.ts`).** `NEXT_PUBLIC_*` variables must be referenced as literal `process.env.NEXT_PUBLIC_X` so Next inlines them at build time. The module exports `whatsappNumber` (digits only, validated 8 to 15 digits, else `null`) and `formspreeEndpoint` (must start with `https://formspree.io/`, else `null`). A missing value disables the matching button and shows a short note; development also logs a console warning. Changing either variable on Vercel needs a redeploy because the values are inlined at build.

**Message builder.** `buildOrderMessage(order, catalog): string` is a pure function, shared by the drawer and the contact section. Example output:

```
*New Order Inquiry: Queen Sugar and Crafts*

*Occasion:* Wedding
*Date:* Saturday 14 June 2025
*Size:* 2-Tier (serves 40-60)
*Sponge:* Vanilla
*Filling:* Raspberry jam
*Finish:* Fondant
*Reference design:* Blush Rose Tier (from £320)
*Delivery:* Delivery to 12 High St, Leeds
*Notes:* Gold leaf accents, pale pink flowers

*Name:* Amara
*Email:* amara@example.com
*Phone:* 07123 456789
```

Omitted fields (no reference, no notes, no phone) drop their line, so no empty labels appear. The WhatsApp bold markers use `*`. `buildWhatsAppUrl(number, message)` returns `https://wa.me/${number}?text=${encodeURIComponent(message)}`. `sendWhatsApp()` calls `window.open(url, '_blank', 'noopener,noreferrer')` synchronously inside the click handler, so popup blockers allow it. Very long messages are truncated at 1,500 characters of notes, because `wa.me` URLs have practical length limits (about 2,000 characters in some browsers). The schema already caps notes at 1,000.

**Email payload.** `buildFormspreePayload(order, catalog)` returns a flat `Record<string, string>` with one readable field per item, plus `message` (the same text as WhatsApp, with `*` markers stripped), `_subject` (e.g. `New cake inquiry: Wedding, 14 Jun 2025`), `_replyto` (only if an email was given), and `_gotcha: ''`.

```ts
export async function postToFormspree(endpoint: string, payload: FormspreePayload): Promise<SubmitResult> {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (res.ok) return { ok: true };
  const data = await res.json().catch(() => null);
  return { ok: false, message: data?.errors?.map((e: { message: string }) => e.message).join(', ') ?? 'Something went wrong. Please try again.' };
}
```

Network exceptions are caught and mapped to `{ ok: false, message: 'Could not reach the server...' }`. A 15-second `AbortController` timeout prevents a stuck spinner.

**`SubmitActions` component.** Props: `order: InquiryOrder`, `onEmailSuccess`. Renders the primary button (WhatsApp green is not used; the button uses espresso fill with a Lucide `MessageCircle` icon to stay on-brand) and the secondary outline button (Lucide `Mail`). While submitting, both are disabled and the email button shows a spinner (`aria-busy`). Errors render in a `role="alert"` region with "Try again" and a pointer to WhatsApp. Successful email submit triggers a `sonner` toast and the `Confirmation` screen.

**Contact section.** `ContactSection` has a small react-hook-form (name, email or phone, message), builds a lighter `ContactOrder` (`kind: 'contact'`), and reuses `SubmitActions` with the same builders; the message header changes to "New Contact Message".

**Photos.** Photo upload is not possible through `wa.me` or a Formspree JSON request. The review screen and confirmation both show: "Have inspiration photos? Attach them in the WhatsApp chat." The reference design picker (catalog thumbnails) and reference links are the in-form way to share a look.

## 6. Styling System

CSS variables in `globals.css`, mapped to Tailwind and shadcn tokens:

| Token | Value | Use |
|---|---|---|
| `--background` | `#FAF7F2` | page |
| `--foreground` | `#2C221E` | text |
| `--accent` | `#C88A7E` | blush/terracotta, hover states, badges |
| `--accent-warm` | `#D4A373` | secondary accent |
| `--gold` | `#C59B27` | rules, icons, focus accent, large text |
| `--muted` | `#F1EBE1` | card surfaces |
| `--border` | `rgba(44,34,30,.12)` | hairlines |
| `--ring` | `#C59B27` | focus ring |

Contrast notes: espresso on cream is about 13:1. Gold `#C59B27` on cream is about 2.4:1, so it is limited to decorative elements and non-text UI indicators. Small link and label text uses espresso or a darkened terracotta (`#A8685B`, about 4.5:1) rather than the raw accent. Verify with an automated check during implementation.

Type scale: serif headings use `text-4xl md:text-6xl` with tight leading and slight negative tracking; eyebrows use uppercase sans at `text-xs tracking-[0.2em]`. Spacing: sections use `py-24 md:py-32`; container `max-w-7xl px-5 md:px-8`.

Motion: durations 300 to 600 ms, ease `[0.22, 1, 0.36, 1]`. A shared `MotionConfig reducedMotion="user"` at the root makes all Framer Motion animations honor the OS setting.

## 7. Media and Deployment

`next.config.ts`:

```ts
const config: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 640, 828, 1080, 1440, 1920],
    imageSizes: [96, 192, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // remotePatterns added only if remote posters are used
  },
  async headers() { /* long-cache for /videos and /images, security headers */ },
};
```

- Vercel free tier counts image optimizations (source images) per month, so the catalog should stay small and images pre-resized to at most 2000 px on the long edge. The READMEs state this.
- Videos are served from `/public/videos` by the CDN. Keep them under 10 MB (H.264, 720p, no audio track for ambient clips, `-movflags +faststart`). Documented command:
  `ffmpeg -i in.mov -vf "scale=-2:720" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart out.mp4`
- Security headers: `X-Content-Type-Options`, `Referrer-Policy`, and a CSP that allows `frame-src` for `youtube-nocookie.com`, `player.vimeo.com`, and `player.cloudinary.com` only. The CSP is introduced in report-only mode first because Next injects inline scripts; moving to a nonce-based policy is optional.
- A static build works. No server runtime is required.
- `.env.example` documents `NEXT_PUBLIC_WHATSAPP_NUMBER` (international format, digits only, e.g. `447123456789`) and `NEXT_PUBLIC_FORMSPREE_ENDPOINT` (e.g. `https://formspree.io/f/xxxxxxxx`).
- In Formspree, set the allowed domains to the Vercel domain to reduce abuse of the public endpoint.

## 8. Dependencies

Runtime: `next`, `react`, `react-dom`, `framer-motion`, `lucide-react`, `zustand`, `react-hook-form`, `@hookform/resolvers`, `zod`, `react-day-picker`, `date-fns`, `sonner`, `clsx`, `tailwind-merge`, and `radix-ui` (dialog, tabs, popover, label, radio-group). shadcn-style components are written by hand in `components/ui/` on top of these, with native `<select>` elements for mobile-friendly dropdowns.

Dev: `eslint`, `eslint-config-next`, `@types/*`, and `prettier` with `prettier-plugin-tailwindcss`.

Installed: Next.js 16, React 19, Tailwind v4, zod 4.

## 9. Error Handling

| Case | Behavior |
|---|---|
| Hero or card video fails | Poster shown, no error UI |
| Image 404 | Card shows a neutral cream placeholder with the title (via `onError` state) |
| Invalid catalog item | Build fails with item id in message |
| Unsafe embed host | `parseEmbedUrl` returns null; item falls back to poster, and a dev-only console warning is logged |
| Step validation fails | Inline field errors, focus moves to first invalid field |
| Formspree network error or timeout | Inline alert, data retained, Retry and WhatsApp option |
| Formspree non-2xx | Inline alert with Formspree's error messages, data retained |
| Missing or invalid env var | The matching button is disabled with a short note |
| Popup blocked on WhatsApp | The button is a direct user click, so this is rare; the confirmation area shows a plain `wa.me` link as fallback |

## 10. Testing Strategy

- **Static:** `tsc --noEmit`, `next lint`, `next build` in CI; a GitHub Actions workflow runs all three.
- **Unit (Vitest):** `schemas.ts` (lead-time, delivery address rule, contact rule, honeypot), `parseEmbedUrl` allow-list, `validateCatalog`, `buildOrderMessage`, `buildWhatsAppUrl`, `buildFormspreePayload`, `postToFormspree` (mocked `fetch`), env validation, store transitions (`openOrder` prefill and step selection).
- **Component (Testing Library):** filter tabs filter the grid; lightbox keyboard navigation and focus return; drawer blocks Next on invalid steps and shows summary; inquire from card preselects reference.
- **Accessibility:** `axe-core` via `vitest-axe` on key components, and a manual Lighthouse pass before deploy.
- **Manual:** 320px, 768px, and 1280px viewports; keyboard-only pass; reduced-motion on; throttled network for video fallback.

## 11. Implementation Plan (suggested order)

1. Scaffold Next.js, Tailwind, shadcn, fonts, tokens, folder structure, media READMEs and placeholders.
2. Types, `catalog.ts`, `site.ts`, `order-options.ts`, `validateCatalog`.
3. Media components (`AmbientVideo`, `EmbedPlayer`, `MediaFrame`).
4. Navbar, footer, hero.
5. Exhibition: tabs, cards, lightbox.
6. Craftsmanship section.
7. Store, schemas, Order Drawer steps, summary, confirmation.
8. Submission layer (message builder, Formspree client, `SubmitActions`), Contact section, `.env.example`.
9. Accessibility, performance, and test pass; Vercel deploy notes in the root `README.md`.

## 12. v2 Note: Payments

v1 has no payment. Prices shown are "From £X" guides, and the final quote is agreed over WhatsApp or email. For v2, the likely path is a server route that creates a gateway checkout session (for example a deposit) from the validated `InquiryOrder`. Nothing in v1 blocks this: the order schema and message builders are pure and reusable, and the submission layer sits behind `SubmitActions`, where a third action can be added.

## 13. Form update (R14)

`stepDetailsSchema` (cake message, allergies array, allergy other, budget) is merged into `inquirySchema`. `OrderStep` is 0 to 5 (5 is review, `REVIEW_STEP`). `SubmitActions` takes `showWhatsApp` and `emailLabel`; the contact section uses `showWhatsApp={false}`. Contact payload adds `topic` and uses it in `_subject`.

## 14. Open Questions

1. Photos: this design treats product photography as the centerpiece and does not let customers upload files. If you meant customer upload of reference photos, that needs a storage provider (Vercel Blob or Cloudinary) and a different email path, because Formspree JSON cannot carry files. Say so and I will add it as a follow-up.
