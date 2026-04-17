# Ermedika Clinic Web

Modern marketing site + booking flow for **Ermedika Clinic**, a dermatology & aesthetics clinic in Tangerang. Built with Next.js 16 App Router, TypeScript, Tailwind CSS 4, and Framer Motion.

Reference site: https://ermedikaclinic.co.id/

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Runtime | React 19.2, TypeScript 5 |
| Styling | Tailwind CSS 4 (`@theme inline`), custom design tokens |
| Animation | Framer Motion 12 |
| Icons | lucide-react |
| Utilities | clsx, tailwind-merge |

Node.js 20.9+ required (Next 16 minimum).

---

## Scripts

```bash
npm run dev      # dev server (Turbopack)
npm run build    # production build
npm run start    # start production server
npm run lint     # ESLint (flat config)
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout, Outfit font, scroll-behavior
│   ├── globals.css             # Design tokens (cream/rose/gold palette), utilities
│   ├── page.tsx                # Home — composes all sections
│   ├── about/page.tsx          # Tentang Kami
│   ├── treatments/page.tsx     # All treatments explorer (filter + search)
│   ├── skin/[id]/page.tsx      # Skin problem detail (before/after + treatments)
│   └── blog/[slug]/page.tsx    # Article detail
├── components/
│   ├── Header.tsx              # Sticky nav with scroll state, mobile menu
│   ├── Hero.tsx                # Big auto-carousel + results carousel + CTA
│   ├── AutoCarousel.tsx        # Reusable: auto-play + swipe + arrows + dots
│   ├── Wave.tsx                # SVG wave divider
│   ├── SkinProblemsGrid.tsx    # Landing grid — links to /skin/[id]
│   ├── BeforeAfterSlider.tsx   # Documentation carousel on detail page
│   ├── TreatmentList.tsx       # Detail-page treatment cards (opens booking modal)
│   ├── TreatmentsExplorer.tsx  # /treatments page: filter + search + book
│   ├── TreatmentBookingForm.tsx# Treatment-only booking (no doctor required)
│   ├── DoctorRoster.tsx        # Doctor tabs + schedule slots (consultation flow)
│   ├── BookingForm.tsx         # Doctor + schedule booking form
│   ├── BookingCTA.tsx          # Gradient CTA section
│   ├── Testimonials.tsx        # Dark testimonials section
│   ├── Articles.tsx            # Latest articles grid
│   ├── WhyUs.tsx               # Differentiators
│   ├── WhatsAppWidget.tsx      # Floating WhatsApp button (pulse animation)
│   └── Footer.tsx              # Contact, hours, social
├── lib/
│   ├── data.ts                 # All content (skinProblems, doctors, articles…)
│   └── utils.ts                # cn(), formatPrice(), buildWhatsAppMessage(), openWhatsApp()
└── types/
    └── index.ts                # SkinProblem, Treatment, Doctor, Article, Testimonial, BeforeAfterCase
```

---

## Routes

| Route | Description |
|---|---|
| `/` | Home — hero, skin problems grid, why us, doctor roster, testimonials, articles, CTA |
| `/about` | Clinic profile, services, commitments |
| `/treatments` | Full treatment catalogue with category filter + search |
| `/skin/[id]` | Skin problem detail: long description, before/after carousel, treatment list |
| `/blog/[slug]` | Article detail with related posts |

All dynamic routes use `generateStaticParams` for static generation and `generateMetadata` for SEO.

### Route params (Next 16)

Params are asynchronous — always `await` before using:

```tsx
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // ...
}
```

---

## Two Booking Flows

There are **two distinct flows** — do not merge them:

### 1. Treatment booking (no doctor)
Entry points: any "Book" button on `/treatments` or `/skin/[id]`.
Opens `TreatmentBookingForm` modal → user enters name + phone + optional note → redirects to WhatsApp with treatment prefilled. **Clinic admin arranges schedule afterward.**

### 2. Doctor consultation (with schedule)
Entry points: Home `#doctors` section.
User picks a doctor tab → clicks a time slot → `BookingForm` modal opens with doctor + schedule prefilled → submits to WhatsApp. Optional treatment context carried via `?t=<name>` query param.

Both flows funnel into the WhatsApp helper in `lib/utils.ts`:

```ts
buildWhatsAppMessage({
  patientName, complaint, treatmentName, doctorName, schedule,
});
openWhatsApp(msg);
```

`WHATSAPP_NUMBER` is currently hardcoded in `lib/utils.ts` — replace for production.

---

## Content / Data

All content is colocated in `src/lib/data.ts`. To edit prices, schedules, treatments, or add skin problems, edit that file directly. Exports:

- `skinProblems: SkinProblem[]` — 10 problems, each with `beforeAfter` cases + `treatments`
- `doctors: Doctor[]` — name, title, specialization, weekly schedule
- `articles: Article[]` — blog posts with inline markdown-ish content (split on `\n\n`, `## ` → H2)
- `testimonials: Testimonial[]`
- `whyUsPoints[]`

Current skin problems: Anti-Aging, Acne, Pockmarks, Face Reshaping, Hyperpigmentation, Slimming, Intimate Care, Eyes, Skin Surgery, Skin & Venereal Diseases.

### Images

Placeholder imagery uses `picsum.photos`. Replace with real asset paths in:
- `Hero.tsx` → `HERO_SHOWCASE`, `RESULTS_SLIDES`
- `data.ts` → `ba(...)` helper for before/after

Plain `<img>` is used for external URLs (avoids `next/image` remote-pattern config). Switch to `next/image` once assets are served from known hosts and configure `images.remotePatterns` in `next.config.ts` accordingly.

---

## Design System

Defined in `src/app/globals.css` under `@theme inline`:

```
cream-50/100/200/300   warm white neutrals (backgrounds)
rose-50..700           primary brand (warm terracotta)
gold-100..600          accent
charcoal-600..800      text / dark sections
muted-400/500          secondary text
```

Font: Outfit (Google Fonts, loaded via `next/font` in `layout.tsx`).

Reusable utilities in `globals.css`:
- `.glass` / `.glass-dark` — glassmorphism
- `.pulse-wa` — WhatsApp button pulse
- `.float-anim` — floating decoration

---

## AutoCarousel

Shared carousel used by `Hero` (large showcase + results) and anywhere else. Features:

- Auto-play with configurable `interval`
- **Manual swipe** (Framer Motion `drag="x"`)
- Prev/next arrow buttons
- Clickable dot indicators
- Pauses on hover and after user interaction (6s resume delay)

```tsx
<AutoCarousel
  items={[{ src, caption }]}
  interval={5000}
  aspect="aspect-[21/9]"
  rounded="rounded-[2.5rem]"
/>
```

---

## Accessibility / SEO

- Semantic landmarks (`<main>`, `<section>`, `<header>`, `<footer>`) throughout
- `aria-label` on all icon-only buttons
- `lang="id"` on `<html>`
- `data-scroll-behavior="smooth"` on `<html>` (Next 16 opt-in)
- `generateMetadata` on every dynamic page
- `generateStaticParams` for `/skin/[id]` and `/blog/[slug]`

---

## Deployment notes

- Turbopack is the default for `dev` and `build` in Next 16. Use `next build --webpack` to opt out.
- `middleware` is deprecated — use `proxy.ts` if needed.
- `images.domains` is deprecated — prefer `images.remotePatterns`.

See `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md` for full upgrade notes.
