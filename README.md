# The Hiring Project — marketing site

Premium, minimal marketing site for The Hiring Project, a career-coaching
brand helping ambitious professionals — whether they're planning a move
abroad or already there — become job-ready: resume, LinkedIn, recruiter
strategy and interview preparation through The Job Ready Program. Copy is
deliberately country-agnostic (no single market is named) since the brand
targets several English-speaking job markets at once. There is no pricing
on the site; every primary CTA opens an enquiry form.

## Stack

- **Next.js 16** (App Router) + **TypeScript** + **Tailwind CSS v4**
- **Framer Motion** for component-level motion (reveals, fans, hover, magnetic buttons)
- **GSAP + ScrollTrigger** for the one pinned/scrubbed scene (Statement Scene), **desktop only**
- **Lenis** for smooth scrolling, **desktop/mouse only** — disabled on touch devices and when `prefers-reduced-motion` is set, so native scrolling and momentum work normally on phones
- `prefers-reduced-motion` is respected throughout: blur/parallax/pin effects
  are disabled and swapped for simple fades (`src/lib/use-reduced-motion.ts`)
- `(pointer: coarse)` is used to detect touch devices and skip mouse-only
  effects — tilt, magnetic buttons, Lenis (`src/lib/use-pointer-coarse.ts`)

## Design tokens

All colour, radius, shadow and type tokens live in a single file:
[`src/styles/tokens.css`](src/styles/tokens.css), using Tailwind v4's
CSS-first `@theme` config, including the fluid `clamp()` headline sizes
(`text-hero`, `text-heading`, `text-marquee`) used across every section so
headlines scale smoothly between phone and desktop instead of jumping at
breakpoints. Changing a value there (e.g. `--color-cobalt`) updates every
utility class that uses it across the whole site.

## Project structure

```
src/
  app/
    api/enquiry/route.ts   # enquiry form submission endpoint (placeholder — see below)
    layout.tsx, page.tsx, globals.css, opengraph-image.tsx
  components/
    sections/      # one component per page section, in page order
    ui/            # shared primitives — PillButton, Logo, icons, MockPhoto, mock UI cards
    nav.tsx, footer.tsx, enquiry-modal.tsx, mobile-enquire-bar.tsx
  data/
    content.ts     # all copy + placeholder content in one place
  lib/
    motion.ts                    # shared Framer Motion variants
    smooth-scroll-provider.tsx   # Lenis + GSAP ScrollTrigger wiring (desktop-gated)
    enquiry-context.tsx          # global "open enquiry form" state + the modal/mobile bar
    use-reduced-motion.ts        # live prefers-reduced-motion hook
    use-pointer-coarse.ts        # live touch/coarse-pointer hook
  styles/
    tokens.css      # design tokens (colour / type / spacing / shadow / radius)
```

## Page order

Nav → Hero → What we do → Beyond the resume (video) → Sound familiar?
(questions) → Statement scene → The Job Ready Program → Community →
Why I started this (founder story) → Stories → Resources → Tools dock →
Meet the founder → Who it's for → What makes us different → Marquee →
Two split cards → FAQ → Final CTA → Footer.

## The enquiry form

Every primary CTA ("Enquire now") opens a shared modal (full-screen sheet on
mobile, centred card on desktop) — `src/components/enquiry-modal.tsx`,
wired up via `src/lib/enquiry-context.tsx`. It posts to `src/app/api/
enquiry/route.ts`, which currently **only logs the submission server-side**
— there's a `TODO` there marking exactly where to wire in a real email
provider (Resend/Postmark/SendGrid) or CRM (HubSpot/Notion/Airtable) before
launch. The "Get notified" buttons on the free-resources cards open the same
form with the resource name pre-filled.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Deploy on Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import it at [vercel.com/new](https://vercel.com/new) — no extra config
   needed, Vercel detects the Next.js App Router setup automatically.
3. Set the production domain, then update `siteUrl` in
   [`src/app/layout.tsx`](src/app/layout.tsx) to match (it currently points
   at a placeholder `thehiringproject.com.au`).
4. Wire up the enquiry endpoint's `TODO` (see above) before going live —
   right now submissions aren't delivered anywhere.

## Images — what's real vs. mock, and why

Two different kinds of "image" sit in the brief, handled differently:

- **Product/UI mock-ups** (resume, LinkedIn header, calendar invite, profile
  score, recruiter message, job listing, checklist, document covers) are
  **built as real HTML/CSS components**, not photos —
  `src/components/ui/mock-ui-cards.tsx`. These are finished, not placeholders.
- **Photos of people/places** (the brief's Unsplash/Pexels slots — e.g. "indian
  woman professional laptop office", "modern office professional") are
  rendered as a styled placeholder — `src/components/ui/mock-photo.tsx` — a
  duotone panel with a caption naming the exact search term to use. This
  environment has no licensed image-search API (Unsplash/Pexels both require
  an API key) and no way to vet a photo for genuine cultural/visual fit
  (natural-looking, not cheesy, correctly diverse, no recognisable public
  figures) without a human looking at it — so rather than guess, every photo
  slot ships as a clearly marked, correctly-sized, correctly-captioned stand-in.
  Search each component for `MOCK —` to find every slot; each one has the
  exact search term and the `alt` text to carry over when you drop in a real
  photo (ideally via `next/image` once you have real files, for proper
  responsive `sizes`/AVIF/WebP — none of that applies yet since nothing is a
  real raster image today).

## Before launch — outstanding placeholders

- **Logo** — `src/components/ui/logo.tsx` is a rebuilt placeholder matching
  the brand description. Swap in the real SVG when supplied.
- **Photos** — see "Images" above; search for `MOCK —`.
- **`[FOUNDER NAME]` / `[FOUNDER PHOTO]`** — `src/data/content.ts`
  (`founder`, `founderStory.signature`), used in "Why I started this" and
  "Meet the founder".
- **`[PLACEHOLDER]`** — the three story bento testimonials in
  `storyBentoItems` (`src/data/content.ts`) — no outcomes/testimonials have
  been invented.
- **Enquiry delivery** — the `TODO` in `src/app/api/enquiry/route.ts`.
- **Legal pages** — Footer links to `/privacy` and `/terms` are not yet
  built as routes.
- **`siteUrl`** in `src/app/layout.tsx` — placeholder production domain.

## Mobile / tablet notes

The whole site was built mobile-first (base ≤639 / sm 640 / md 768 / lg
1024), without changing the desktop layout:

- **Nav** collapses below `lg` into a small "Enquire now" pill + menu button;
  the menu opens a full-screen navy sheet with large staggered links, closes
  on Esc / backdrop tap / the Android back gesture, and traps focus.
- **Hero** fan reduces from 7 cards to 5 with a narrower spread (±8° vs
  ±14°) below `lg`, buttons stack full-width, and floating tags drop from 4
  to 2 so nothing bleeds off-screen; the section targets `100dvh`.
- **Statement scene** drops the GSAP pin/scrub below `lg` (`gsap.matchMedia`)
  in favour of a plain per-line fade-in — pinning is what causes jank on
  phones.
- **The Job Ready Program** swaps its desktop tab+grid for a sticky
  segmented control (sticks under the nav while the section is in view) over
  a vertical accordion of steps below `lg`.
- **Community** swaps the 24-portrait scatter-to-cloud for two 12-portrait
  auto-scrolling strips below `lg` — same visual idea, no scatter-physics
  cost on a phone GPU.
- **Resources / What-we-do card stack** use native scroll-snap swipe rows
  (with a visible peek of the next card) instead of the desktop
  diagonal-stack / arrow-carousel.
- **Why I started this** shows the portrait above the story (not beside it)
  and truncates to 3 paragraphs behind a "Read the full story" toggle.
- **Footer** columns collapse into an accordion below `md`.
- **Enquiry form** is a full-screen sheet with a drag handle, 16px inputs
  (prevents iOS auto-zoom), correct `autoComplete`/`inputMode` per field, and
  a submit button that stays sticky above the on-screen keyboard and the
  safe area.
- Lenis and the GSAP pin are both gated off on `(pointer: coarse)` /
  `prefers-reduced-motion`; mouse-tilt and the magnetic-button effect never
  fire without `mousemove` events, which touch devices don't send.

## Accessibility & performance

- Semantic landmarks, visible focus rings, `aria-label`s on icon-only
  buttons, a real focus trap + Esc/backdrop/back-gesture close on both the
  enquiry sheet and the mobile nav sheet.
- Verified with Lighthouse (mobile emulation, 412×823, simulated throttling)
  against a local production build on 2026-11-28:
  **Performance 91 · Accessibility 100 · Best Practices 100 · SEO 100**
  (LCP 3.5s, CLS 0, TBT 30ms). LCP is the one metric above the usual 2.5s
  target — on this build it's driven by the Framer Motion/GSAP/Lenis bundle
  needing to load before the hero's motion-driven headline is considered
  "stable" by the LCP algorithm; a real CDN deploy (Vercel edge, HTTP/2,
  cached assets) will typically beat this local simulated-4G number by a
  wide margin, but it's worth re-measuring once deployed rather than taking
  this number as final.
- `prefers-reduced-motion: reduce` disables Lenis, the GSAP pin, the marquee,
  blur-based reveals and the floating-tag bob — everything still reveals via
  simple opacity fades.
