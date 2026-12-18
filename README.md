# Happy Wedding Cars Rental — Luxury Wedding Car Website

A premium, reusable website for wedding and luxury car rental businesses.
Built as a demo for a **fictional** company in Addis Ababa, and designed to
be re-branded for real clients by editing configuration and content only.

- Next.js 16 (App Router, Cache Components, Turbopack) · React 19 · TypeScript (strict)
- Tailwind CSS v4 · lucide-react · motion (Framer Motion)
- Fully static: every page is prerendered. No backend, database or payments.
- Inquiries are validated in the browser and sent as a pre-filled WhatsApp message.

## Commands

```bash
npm install        # install dependencies
npm run dev        # development server → http://localhost:3000
npm run build      # production build (also type-checks)
npm start          # serve the production build
npm run lint       # ESLint
npx tsc --noEmit   # type check only
```

Set `NEXT_PUBLIC_SITE_URL=https://client-domain.com` in production so
canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt` use the real domain.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, brand story, featured fleet, value points, packages, gallery preview, process, testimonials, final CTA |
| `/fleet` | Search, category / transmission / seat filters, sorting, mobile filter drawer, empty state |
| `/fleet/[slug]` | Image gallery + lightbox, specs, features, suitability, WhatsApp inquiry form, related vehicles |
| `/packages` | Three illustrative packages, custom convoy section; each links to a pre-selected inquiry |
| `/gallery` | Filterable masonry gallery with keyboard / swipe lightbox |
| `/about` | Introduction, principles, service approach |
| `/contact` | Full inquiry form (pre-fills from `?vehicle=<slug>` or `?package=<id>`), contact details, optional map |
| 404 | Branded not-found page |

## Project structure

```
src/
  config/
    brand.ts        ← ALL business details, theme colours, CTA labels, SEO, demo mode
    images.ts       ← image registry (imports + alt text + focal points)
    fonts.ts        ← display + body fonts
  data/
    vehicles.ts     packages.ts   gallery.ts
    testimonials.ts navigation.ts content.ts (homepage/about copy)
  lib/              fleet selectors, WhatsApp message builder, SEO helper
  components/
    ui/             Button, Container, Section, SectionHeading, Photo, Icon…
    layout/         Header, Footer, PageHero, ContactDetails, MobileInquiryBar…
    home/  fleet/  packages/  gallery/  inquiry/  motion/
  app/              routes, sitemap.ts, robots.ts, generated icon
  assets/images/    fleet/, details/, wedding/
```

## Re-branding for a new client

1. **`src/config/brand.ts`**: name, short name, monogram, optional logo
   (`logo.src`, a file in `/public`), tagline, description, location, phone,
   WhatsApp number (digits only, international format), email, hours, social
   links, theme colours, hero text, CTA labels, rental types and SEO.
   - Empty strings hide their UI: no email → no email row; no social URLs →
     no icons; no `mapsEmbedUrl` → no map.
   - Theme colours are written to CSS variables, so every component re-themes.
   - The favicon and Apple touch icon are generated from `monogram` and the theme.
2. **`brand.demo.enabled`**: set to `false` only when all content is real. It
   controls the "illustrative / demo" labels across the site.
3. **Structured data**: LocalBusiness JSON-LD is emitted only when
   `seo.structuredData` is true, demo mode is off and `location.address` is set.
4. **Copy**: `src/data/content.ts` (homepage story, value points, process,
   About page), `src/data/packages.ts`, `src/data/testimonials.ts`.
5. **Fonts** (optional): `src/config/fonts.ts`.

## Adding or replacing vehicles

1. Put photos in `src/assets/images/fleet/`.
2. Register them in `src/config/images.ts`:
   ```ts
   import myCar from "@/assets/images/fleet/my-car.jpg";
   // inside images.fleet:
   myCar: photo(myCar, "Accurate description of the photo", "50% 60%"),
   ```
3. Add an entry to `src/data/vehicles.ts` (unique `id` + `slug`, `sortOrder`,
   `featured: true` to show it on the homepage).

The fleet page, filters (built from the data), detail page, related vehicles,
contact-form options and sitemap all update automatically. Only set
`availability` from real, current data; nothing is shown when it is absent.

## Updating images

All photos go through `src/config/images.ts`. Static imports give automatic
sizing (no layout shift) and blur placeholders; Next.js serves optimised
AVIF/WebP. Remote URLs also work (`src: "https://…"`) once the host is added to
`images.remotePatterns` in `next.config.ts`. If an image fails to load, a
branded monogram panel is shown instead.

The gallery is driven by `src/data/gallery.ts` (category, caption, and a `shape`
layout hint: `tall`, `wide` or `square`).

## Honesty safeguards (keep these for real clients)

- No prices, bookings, payments or availability claims. Every form states it is
  an inquiry, and the WhatsApp message includes a disclaimer.
- Packages are labelled illustrative; testimonials are labelled as samples
  (`illustrative: true`) until replaced with genuine, permitted reviews.
- Demo photography is representative (Unsplash, https://unsplash.com/license)
  and does not depict the client's fleet or completed bookings. Replace it with
  the client's own photos before launch.

## Known limitations

- The demo phone/WhatsApp number (`+251 900 000 000`) is a placeholder, so
  WhatsApp opens a chat with a non-existent number until it is configured.
- The demo fleet uses models with verified matching photography. It has no
  Land Cruiser, limousine, Hummer, Chrysler 300C or van entries, and no
  decorated-car or convoy photos. Add these from the client's own photos.
- With only automatic vehicles in the data, the transmission filter shows a
  single option (filters are derived from the data).
- Social icons are hidden until real profile URLs are configured.
- Inquiries are not stored anywhere; they exist only in WhatsApp.
