# Requirements: Queen Sugar and Crafts, Exhibition and Custom Ordering

## Introduction

A single-site web application for the bespoke bakery and craft business **Queen Sugar and Crafts**. It serves two purposes: a high-end visual exhibition of cakes, crafts, and showcase videos, and a custom order inquiry flow. Orders are inquiries (no online payment). The customer submits an inquiry by WhatsApp message or by a Formspree-backed email form. Both channels send the same order payload.

**Stack:** Next.js (latest, App Router), TypeScript (strict), Tailwind CSS, shadcn/ui, Lucide React, Framer Motion, Zustand (order state), Formspree (email form). Deployed to the Vercel free tier.

## Glossary

- **Catalog Item**: One gallery entry (image or video) defined in `src/data/catalog.ts`.
- **Inquiry**: A customer's custom order request, built in the Order Drawer.
- **Order Drawer**: The slide-over multi-step form (shadcn `Sheet`).
- **Lightbox**: The full-screen modal viewer for a Catalog Item.

## Release Scope

- **v1 (this spec):** inquiry-based ordering only. Customers send their order by WhatsApp or the Formspree email form, and the bakery confirms details and takes payment outside the app. There is no cart total, checkout, or payment gateway.
- **v2 (future):** online payment through a payment gateway. v1 keeps the order data typed and in one schema (`src/lib/schemas.ts`) so v2 can add pricing, deposits, and a gateway checkout without reworking the form.

## Confirmed Decisions

1. **Submission channels:** WhatsApp (primary) and Formspree email form (secondary). There is no custom backend, no `/api/inquiry` route, and no email provider SDK.
2. **Currency:** British pounds (£). Prices display as "From £X".
3. **Minimum lead time:** 7 days, configurable in `src/data/site.ts`.
4. **Hero video:** a compressed local MP4 at `/public/videos/hero.mp4`, with a poster at `/public/images/hero-poster.jpg`.
5. **Photos:** product photography is the centerpiece. Gallery images, lightbox, and the reference item shown in the order flow are all photo-led. Customers cannot upload files through the form (see R5.10 and R11).

## Assumptions (confirm or correct)

1. The Instagram handle, business hours, and pickup address are placeholders in `src/data/site.ts`.
2. The WhatsApp number is read only from `NEXT_PUBLIC_WHATSAPP_NUMBER`.
3. Single page with section anchors. No user accounts, no payments.
4. Mock media: placeholder images are generated so the app builds and renders before the owner adds real photos.

## Requirements

### R1. Hero Section

**User story:** As a visitor, I want an immersive first impression, so that I understand the brand and can act immediately.

Acceptance criteria:
1. The hero SHALL display the brand name "Queen Sugar and Crafts", an artisanal tagline, and two CTAs: "Explore Exhibition" (scrolls to the gallery) and "Request Custom Order" (opens the Order Drawer).
2. The hero SHALL render an ambient `<video>` with `autoPlay`, `muted`, `loop`, `playsInline`, and a `poster` image.
3. The hero SHALL provide a pause/play button and a mute/unmute button, each with an accessible name and state (`aria-pressed`).
4. WHEN the user has `prefers-reduced-motion: reduce`, the hero SHALL NOT autoplay and SHALL show the poster.
5. WHEN the video file is missing or fails to load, the hero SHALL show the poster image with no broken-media UI.
6. The hero video source SHALL be configurable as a local file under `/public/videos/` or an external URL.
7. Text over media SHALL meet WCAG AA contrast (4.5:1) using an overlay gradient.

### R2. Exhibition Gallery

**User story:** As a visitor, I want to browse and filter cakes, crafts, and videos, so that I can find designs I like.

Acceptance criteria:
1. The gallery SHALL provide filter tabs: All, Wedding Cakes, Birthday & Celebration, Cupcakes & Treats, Handmade Crafts.
2. Selecting a tab SHALL filter items without a page reload and animate the layout change. Tabs SHALL be keyboard-operable with arrow keys and expose `role="tablist"`.
3. The gallery SHALL support Catalog Items of `type: 'image' | 'video'` in one grid, using a responsive masonry-style layout (1 column on mobile, 2 on tablet, 3 on desktop).
4. Each card SHALL show title, brief description, starting price, and serving size, and an "Inquire About This Design" button.
5. Image cards SHALL zoom subtly on hover and focus.
6. Video cards SHALL show a play badge. On hover-capable devices they SHALL play a muted preview on hover; on touch devices they SHALL show the poster and badge only.
7. Images SHALL use `next/image` with correct `sizes`, a fixed aspect ratio (no layout shift), and lazy loading below the fold.
8. WHEN a filter has no items, the gallery SHALL show an empty state message.
9. Items SHALL reveal with a subtle Framer Motion transition that respects reduced motion.

### R3. Lightbox

**User story:** As a visitor, I want to view a design full screen, so that I can appreciate the detail.

Acceptance criteria:
1. Clicking a card (not its inquire button) SHALL open the Lightbox for that item.
2. For images, the Lightbox SHALL show the high-resolution image. For videos, it SHALL show a `<video controls playsInline>` with a poster, or an iframe embed for YouTube/Vimeo.
3. The Lightbox SHALL show title, description, price, servings, and an "Inquire About This Design" button.
4. The Lightbox SHALL support close (Esc, close button, backdrop click), previous/next (buttons and arrow keys) within the current filter, and trap focus, restoring focus to the trigger on close.
5. WHEN the Lightbox closes or navigates away from a video, playback SHALL stop.
6. Body scroll SHALL be locked while open.

### R4. Craftsmanship Spotlight

**User story:** As a visitor, I want to learn the story and process behind the brand, so that I trust the quality.

Acceptance criteria:
1. The section SHALL present the brand story, ingredient quality points, and handmade detailing in an editorial layout.
2. The section SHALL include a process video framing card that uses the same video component as the hero (local file or embed) with a poster fallback.
3. WHEN no process video is configured, the card SHALL display a still image with a caption.
4. All copy SHALL be editable in `src/data/site.ts`.

### R5. Custom Order Builder

**User story:** As a customer, I want to configure a custom order step by step, so that the bakery gets the details they need.

Acceptance criteria:
1. The Order Drawer SHALL open from the navbar, the hero CTA, gallery inquire buttons, and the Lightbox.
2. The drawer SHALL present four steps with a progress indicator, Back/Next controls, and per-step validation that blocks Next until required fields are valid:
   - **Step 1, Occasion & Date:** occasion (select) and event date (date picker). Past dates and dates earlier than the minimum lead time (default 7 days, configurable) SHALL be disabled.
   - **Step 2, Size & Flavor:** size (6" Round, 8" Round, 2-Tier, 3-Tier), sponge flavor, filling, and finish (Buttercream or Fondant). Servings guidance SHALL be shown per size.
   - **Step 3, Inspiration:** reference design (auto-populated when opened from a Catalog Item, removable or changeable) and a notes textarea (max 1000 characters with counter). The option to attach reference links SHALL be text only (no file upload in v1).
   - **Step 4, Delivery & Contact:** Delivery or Pickup. Delivery requires an address. Contact requires name, and at least a valid email or phone. Optional preferred contact method.
3. WHEN opened from "Inquire About This Design", the drawer SHALL preselect the item as the reference and, where the item defines a category-appropriate default (for example, a tier count), prefill size.
4. After Step 4, the drawer SHALL show a review screen with a clean order summary, each section having an "Edit" link back to its step.
5. The review screen SHALL show two submit actions: a primary "Send via WhatsApp" button and a secondary "Submit via Email Form" button (see R12).
6. Form data SHALL persist in the store while the drawer is closed and during the session (and in `sessionStorage`), and SHALL be cleared after successful submission.
7. Closing the drawer with unsaved changes SHALL NOT lose data. A "Start over" action SHALL reset it.
8. The drawer SHALL be fully usable on a 320px-wide viewport and be a full-width sheet on mobile.
9. The Formspree request SHALL include a honeypot field (`_gotcha`), which Formspree uses to discard bot submissions.
10. The review and confirmation screens SHALL tell the customer they can attach inspiration photos in the WhatsApp chat. Direct file upload is not supported, because Formspree JSON requests and `wa.me` links cannot carry files.

### R6. Navigation and Footer

**User story:** As a visitor, I want to move around easily and find contact details.

Acceptance criteria:
1. The navbar SHALL be sticky with a glassmorphism style (backdrop blur, translucent cream), with jump links to Exhibition, Craftsmanship, and Contact, plus an "Order Inquiry" button showing the number of items in progress when relevant.
2. The navbar SHALL highlight the active section while scrolling and collapse to an accessible mobile menu below `md`.
3. The footer SHALL include Instagram and WhatsApp quick-chat links (WhatsApp uses `https://wa.me/<number>?text=<prefilled>`, with the number from `NEXT_PUBLIC_WHATSAPP_NUMBER`), business hours, and pickup location with a map link.
4. External links SHALL use `rel="noopener noreferrer"` and `target="_blank"`.
5. A "Skip to content" link SHALL be the first focusable element.

### R7. Data and Media Structure

**User story:** As the owner, I want to drop in my own photos and videos easily.

Acceptance criteria:
1. The repo SHALL contain `/public/images/cakes/` and `/public/videos/` with placeholder media and a `README.md` in each describing naming, recommended dimensions, and size limits.
2. `src/data/catalog.ts` SHALL export a typed `catalog: CatalogItem[]` and category definitions. Adding an item SHALL require only editing that file and adding the media.
3. A discriminated union SHALL type items: image items require `src`; video items require `poster` and at least one of `videoSrc` or `embedUrl`.
4. A build-time/dev-time validation SHALL fail loudly (type error or thrown error with the item id) on malformed items, duplicate ids, or unknown categories.
5. Local videos SHOULD be under 10 MB each. The READMEs SHALL document an ffmpeg command for compression, and the embed option SHALL be documented as the way to avoid Vercel bandwidth limits.

### R8. Visual Design

Acceptance criteria:
1. Colors SHALL be defined as design tokens: background `#FAF7F2`, text `#2C221E`, accents `#D4A373` and `#C88A7E`, gold `#C59B27`.
2. Headings SHALL use Playfair Display and body/UI SHALL use Plus Jakarta Sans, both loaded with `next/font/google` (self-hosted, `display: swap`).
3. Layouts SHALL be mobile-first with generous whitespace.
4. Gold SHALL be used for decorative highlights and large text only unless its contrast on the background meets AA for the text size.

### R9. Accessibility

Acceptance criteria:
1. All interactive elements SHALL be keyboard reachable with a visible focus ring.
2. All images SHALL have meaningful `alt` text from catalog data. Decorative media SHALL use `alt=""` or `aria-hidden`.
3. Modals and drawers SHALL use Radix primitives (via shadcn) providing focus trapping, labelled titles, and Esc to close.
4. Form errors SHALL be associated with fields (`aria-describedby`, `aria-invalid`) and announced via a live region.
5. Animations SHALL respect `prefers-reduced-motion`.
6. Target: Lighthouse Accessibility score of 95 or higher on the home page.

### R10. Performance and Deployment

Acceptance criteria:
1. `next build`, `tsc --noEmit`, and `next lint` SHALL pass with zero errors. TypeScript SHALL run with `strict: true` and no `any`.
2. `next.config.ts` SHALL configure `images` (formats AVIF/WebP, `deviceSizes`, and `remotePatterns` limited to hosts used for embedded posters, if any).
3. Videos SHALL use `preload="metadata"` (hero uses `preload="auto"` only when not reduced-motion and not data-saver), and below-the-fold videos SHALL load lazily via IntersectionObserver.
4. The app SHALL need no custom server code and SHALL work with Vercel free-tier defaults.
5. Configuration SHALL live in environment variables documented in `.env.example`: `NEXT_PUBLIC_WHATSAPP_NUMBER` and `NEXT_PUBLIC_FORMSPREE_ENDPOINT`. Both are public by design (they are exposed to the browser); the Formspree endpoint is protected by Formspree's own spam filtering and domain allow-listing.
6. Target: LCP under 2.5 s on a mobile profile with the hero poster as the LCP element (`priority`).

### R11. Out of Scope (v1)

Online payments and any payment gateway (planned for v2), user accounts, an admin dashboard or CMS, customer file uploads (needs storage such as Vercel Blob or Cloudinary, and a Formspree plan that supports files), multi-language support, and order tracking.

### R12. Order Submission and Contact Flow

**User story:** As a customer, I want to send my order by WhatsApp or by email form, so that I can use whichever I prefer.

Acceptance criteria:
1. The order review step SHALL provide "Send via WhatsApp" (primary button) and "Submit via Email Form" (secondary button).
2. "Send via WhatsApp" SHALL build one plain-text message containing: occasion, event date (formatted, e.g. "Saturday 14 June 2025"), size and servings, sponge, filling, finish, reference item (title and price), delivery or pickup (with address for delivery), customer notes, reference links, and customer name and contact details. It SHALL URL-encode the message and open `https://wa.me/<number>?text=<encoded>` in a new tab (`noopener,noreferrer`).
3. WHEN `NEXT_PUBLIC_WHATSAPP_NUMBER` is missing or not 8 to 15 digits after stripping `+`, spaces, and dashes, the WhatsApp button SHALL be disabled with an explanatory message, and a warning SHALL be logged in development.
4. "Submit via Email Form" SHALL send the same order data as a JSON `POST` to `NEXT_PUBLIC_FORMSPREE_ENDPOINT` with headers `Content-Type: application/json` and `Accept: application/json`.
5. The email payload SHALL contain a readable field per item (for example `occasion`, `eventDate`, `size`, `sponge`, `filling`, `finish`, `referenceItem`, `fulfilment`, `address`, `notes`, `name`, `email`, `phone`), plus `message` (the same text as the WhatsApp message), `_subject`, `_replyto` (when the customer gave an email), and `_gotcha` (empty).
6. WHILE the request is in flight, the email button SHALL show a loading state and both buttons SHALL be disabled.
7. WHEN Formspree responds with a 2xx status, the app SHALL show a confirmation screen and a success toast, and SHALL clear the saved draft.
8. WHEN the request fails (network error, non-2xx, or Formspree validation errors), the app SHALL show an inline error with the failure reason when available, keep all form data, and offer a retry and the WhatsApp option.
9. WHEN `NEXT_PUBLIC_FORMSPREE_ENDPOINT` is missing or is not an `https://formspree.io/` URL, the email button SHALL be disabled with an explanatory message.
10. The WhatsApp path SHALL NOT clear the draft automatically, because the app cannot confirm the customer sent the message. The customer sees a "Start a new order" action instead.
11. A standard "Contact Us" section (`#contact`) SHALL offer a short form (name, email or phone, message) with the same two channels: "Send via WhatsApp" and "Submit via Email Form", plus the business hours and pickup details.
12. The WhatsApp message builder and the payload builder SHALL be pure functions in `src/lib/` shared by the order flow and the contact section, with unit tests.

### R13. Visual Direction (reference: Dolcino "Luxury desserts")

Acceptance criteria:
1. The hero SHALL be a full-bleed, dark, cinematic video with a script-font brand headline (gold first line, cream second line), a small caps eyebrow, and square gold CTAs.
2. Below the hero, a four-column specialties row with thin gold line icons SHALL link to the matching exhibition filter.
3. The exhibition SHALL sit on a dark espresso section (`.theme-dark`) so photography stands out, with a script eyebrow, wide-tracked uppercase heading and a gold diamond ornament.
4. The craftsmanship section SHALL use an image/video frame with a double gold outline.
5. A full-bleed four-photo strip and a parallax photo band with a script quote SHALL separate the content sections.
6. Business hours SHALL appear in a double-gold-bordered box with dotted leaders.
7. The footer SHALL be dark, with a centered crown mark, script tagline, diamond-shaped social buttons, hours and pickup details.
8. The brand palette in R8 still applies. Gold text on dark backgrounds meets AA contrast; on cream it stays decorative.

### R14. Form Content (update)

Acceptance criteria:
1. The order drawer SHALL have five steps plus review: (1) Occasion & date, (2) Size & flavor, (3) Cake details, (4) Inspiration, (5) Delivery & contact.
2. Step 3 "Cake details" SHALL contain: a message-on-the-cake field (optional, max 80 characters, with counter), allergy and dietary checkboxes (tree nuts, peanuts, gluten/wheat, dairy/milk, eggs, soy, sesame, alcohol-free) plus an "other allergies or details" field (max 200 characters), and a budget range select (optional): under £50, £50 to £100, £100 to £200, £200 to £400, £400 or more, not sure yet.
3. Message, allergies and budget SHALL appear in the review summary, the WhatsApp message and the Formspree payload (`cakeMessage`, `allergies`, `budget`), and SHALL be omitted when empty.
4. Option lists (occasions, sizes, sponges, fillings, finishes, budgets, allergies, contact topics) SHALL live in `src/data/order-options.ts` so the owner can edit them.
5. The Contact Us form SHALL be email-only (Formspree). It SHALL collect name, email or phone (at least one), a required topic (quote, general question, existing order, events, feedback) and a message, and SHALL show a single "Send message" button. This replaces R12.11 for the contact form.
6. Catalog price and servings SHALL be optional. Items without them SHALL show "Price on request".

### R15. Consent, Privacy and Copyright

Acceptance criteria:
1. The order review screen SHALL show a required, unticked consent checkbox above the submit buttons. Both "Send via WhatsApp" and "Submit via Email Form" SHALL do nothing and show an error until it is ticked. The wording SHALL cover use of the details (including allergy and dietary information, which is health data and needs explicit consent), a link to the Privacy Notice, and that the order is an inquiry until the bakery confirms details, price and availability.
2. The Contact Us form SHALL have a required consent checkbox linking to the Privacy Notice.
3. Each Formspree submission SHALL include `consent` (the wording agreed to) and `consentedAt` (ISO timestamp) as a record of consent.
4. A `/privacy` page SHALL provide a UK GDPR Privacy Notice: controller, data collected, purposes and lawful basis, recipients (Formspree, WhatsApp/Meta, Vercel), international transfers, retention, rights, ICO complaints, children, and copyright. Controller name, contact email, postal address, retention period and date SHALL come from `siteConfig.legal`.
5. The footer SHALL show a copyright line, a statement that photographs, videos, designs and text may not be reused without written permission, and a link to the Privacy Notice.
6. Navigation links SHALL work from `/privacy` (they point to `/#section`).
7. The Privacy Notice is a template and SHALL be reviewed by the owner (and ideally a professional) before launch.

### R16. Design Polish (Dolcino reference, round 2)

Acceptance criteria:
1. When there is no hero video, the hero SHALL be a cross-fading photo slideshow (3 photos) with a slow zoom, a per-slide eyebrow line, diamond dot controls and a pause button. It SHALL not auto-advance or zoom under reduced motion. A hero video, when configured, takes precedence.
2. The navbar SHALL be transparent over the hero and become a dark glass bar after scrolling; on inner pages it SHALL always be solid.
3. A vertical gold "Request Custom Order" tab SHALL sit on the right edge on desktop and hide while the order drawer is open.
4. A "Cake Menu" section (nav: Menu) SHALL list sizes with servings (dotted leaders), sponges, fillings and finishes from `order-options.ts` over a dark photo, with a "Build Your Cake" button that opens the order drawer. It SHALL not show invented prices.
5. The photo strip SHALL be a swipeable full-bleed carousel of up to 12 photos (one from each category in turn) with diamond arrow buttons and dot indicators; each photo links to its category in the exhibition.
6. The photo band SHALL include a "Request Custom Order" button.
7. Section headings SHALL reveal on scroll, honoring reduced motion.
8. `next/image` SHALL use `preload` (Next 16) instead of the deprecated `priority`.

### R17. Working Without Formspree

Acceptance criteria:
1. WHEN `NEXT_PUBLIC_FORMSPREE_ENDPOINT` is missing, invalid, or the `.env.example` placeholder, the email button SHALL stay visible but disabled, with a note that the email form is not set up yet, and WhatsApp SHALL remain fully usable.
2. In that case the Contact Us form SHALL also offer "Send via WhatsApp" (same consent checkbox), next to the disabled email button.
3. The Privacy Notice SHALL mention Formspree only when it is configured.

### R18. Royal Luxury Redesign

Acceptance criteria:
1. Typography SHALL use Cinzel (classical capitals) for headings, navigation and buttons, Cormorant Garamond for titles and editorial text, Pinyon Script for flourishes, and Plus Jakarta Sans for body text. This replaces Playfair Display from R8.
2. Dark sections SHALL use a deep espresso background with a soft gold glow and a faint gold diamond lattice (`.bg-royal`); light sections SHALL use warm ivory with a fine gold lattice (`.bg-ivory`).
3. The brand name in the hero SHALL use metallic gold-foil text with a slow light sweep (disabled under reduced motion), under a gold crown emblem.
4. The hero SHALL show photos inside a gold double-framed arch (not stretched full-screen), with a staggered entrance animation.
5. Gold buttons SHALL use a metallic gradient with a light sheen on hover.
6. Gallery cards SHALL use a uniform 4:5 crop with square corners, a gold frame that draws in on hover, and a centered caption; the grid SHALL show 9 designs first with a "View all" button. This replaces the masonry layout in R2.3. Filter tabs SHALL be gold-underlined capitals.
