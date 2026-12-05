# InteractUp — "THE STAGE" Redesign

> **InteractUp Nexus National Hackathon (Round 1)** — Complete redesign, engineering build, and deployment-ready production web application for [https://www.interactup.in](https://www.interactup.in).

## Measured Quality (Lighthouse Mobile Audit)
- **Performance:** `100 / 100` (`LCP 0.9s`, `FCP 0.9s`, `CLS 0.000`, `TBT 80ms`, `Speed Index 1.0s`)
- **Accessibility:** `100 / 100`
- **Best Practices:** `100 / 100`
- **SEO:** `100 / 100`
- **Responsive QA:** Zero console errors and `0px` horizontal overflow verified at `390px`, `768px`, and `1440px`.

## Concept: "THE STAGE"
InteractUp is a registered national-level NGO and student-led public-speaking and leadership movement (**5,000+ members, 45+ institutions, 14+ active initiatives, 400+ casing outlines solved, 300+ students helped past stage anxiety, 100% free**). Instead of a generic template or dashboard, the site is built as a stage you walk onto:

`Nervous → Brave → Seen → Connected → Leading → National`

- **Midnight Neon (Default)** dark ink (`#060911`) + Electric Stage Cyan (`#00E5FF`) + Achievement Gold (`#F5B73B`) + **Daybreak** light theme toggle (`#F7F5F0`).
- **5-Audience Switcher** (`I'm a Student` / `College / Faculty` / `Brand / Partner` / `Founder / Builder` / `Just curious`) persisted for the session, dynamically re-ordering and re-wording hero CTAs and spotlight pathways.

## Feature Highlights

### Tier 1 (Core Production Experiences)
1. **Cinematic Home (`/`):** Non-LCP-blocking curtain sweep, Audience Switcher, adaptive WebGL Voice Particle Field (reacts to pointer + optional opt-in mic FFT; graceful Canvas2D/CSS fallback on mobile/low-end), kinetic hero, animated stat counters, pinned 6-chapter Scroll Story, marquee, active competitions, and announcements strip.
2. **30-Second Speaker Booth (`/speak`):** Flagship on-device voice studio — real Web Audio `AnalyserNode` waveform, Web Speech API live captions, 30s countdown timer, random topic generator, transparent on-device scorecard (Fluency `/100`, WPM, highlighted `<mark>` filler words, keyword-overlap topic relevance), Canvas-rendered downloadable PNG result card, WhatsApp booth share, and automatic **Typed / Pasted Fallback Mode** when SpeechRecognition is unsupported or mic is declined. States plainly: *"Your audio never leaves your device."*
3. **Find Your Circle Matcher (`/circles`):** Animated 3-question flow (profile, priority, weekly rhythm) mapped directly to verified InteractUp initiatives and registration links.
4. **Streak Ladder, Simulator & LinkedIn Portfolio Builder (`/streak`):** Visualizes the **loss-pauses-never-resets** certificate streak logic (`Bronze II` → `Gold I (Max)`), LinkedIn-verifiable Certificate ID preview, and an API-key-free LinkedIn Post Builder with 3 tone styles, live post preview, and one-click copy.
5. **National Core Committee & Benefits Vault (`/committee`, `/committee/benefits`):** Procedural React Three Fiber 3D orbital stage + accessible 2D directory toggle, tenure tabs (`2026–2027` live roster + `"Roster under curation"` empty state for adjacent tenures), interactive unlock-style Benefits Vault for all 7 faithful charter privileges, and Volunteer confirmation modal opening WhatsApp `+91 83838 48516` with the exact prefilled message.
6. **Impact & Partners (`/impact`):** Verified reach stats, Brand & College collaboration formats, and prefilled WhatsApp / `mailto:` partnership builder (zero fabricated sponsors, prices, or testimonials).
7. **Unified Join Hub (`/join`):** Single hub for every official WhatsApp link, Google Form, NGO Volunteer flow, and Campus Chapter Request builder.

### Tier 2 & Tier 3
- **14+ Initiatives Explorer (`/initiatives`)** with category filters, search, and clearly marked placeholder slots (`PLACEHOLDERS.md`).
- **Event & Experience Gallery (`/gallery`)** with filters (`Leader Talks`, `Debates & Battles`, `Reels & Clips`, `Workshops & Meetups`) and keyboard-accessible lightbox.
- **Announcements Feed (`/announcements`)** (Mrs. Shweta Shukla's 4-seat Fluency Chapters, Bangalore Connect Circle Meetup, 5,000+ Members Milestone).
- **University Immersion Program — New Delhi Edition (`/immersion`)** rebuilt natively (replacing the legacy iframe) with 10 filterable Mind Games, Delhi landmarks, modular itinerary tabs, Cohort Budget Estimator, and WhatsApp proposal generator.
- **Startup Launchpad, Mind Nutrients & Active Competitions (`/launchpad`)**.
- **Command Palette (`Ctrl/⌘+K`)**, **Campus Chapter Request Flow**, **English / हिन्दी (`EN`/`हिं`) UI Toggle**, **Member Portal Preview (`/portal-preview`, clearly badged `PREVIEW`)**, and custom **404**.

## Tech Stack
- **Core:** Vite 8, React 19, TypeScript, Tailwind CSS v4, React Router v7
- **3D & Motion:** Three.js, React Three Fiber, Drei, Framer Motion, GSAP, Lenis
- **Typography:** Self-hosted Latin WOFF2 (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`) preloaded in `index.html`
- **Data Architecture:** Typed modules under `src/data/` behind `src/services/dataService.ts` — swap-ready for Firebase Firestore or a headless CMS with zero UI changes.

## Setup & Deployment

```bash
# 1. Install dependencies
npm install

# 2. Run local dev server
npm run dev

# 3. Type-check & build production bundle
npm run build

# 4. Preview production build locally
npm run preview

# 5. Deploy to Vercel (SPA rewrites pre-configured in vercel.json)
npx vercel --prod
```

## Project Structure
```text
interactup-web/
├── public/                 # Optimized logo.png, badge.png, og-image.png, favicon.svg, preloaded WOFF2 fonts, robots.txt, sitemap.xml
├── src/
│   ├── components/         # layout/, stage/, booth/, committee/, ui/
│   ├── context/            # AppContext (theme, audience, locale, command palette)
│   ├── data/               # Ground-truth typed datasets (site, audiences, booth, circles, streak, committee, impact, initiatives, gallery, announcements, immersion, launchpad, i18n)
│   ├── hooks/              # useDeviceTier, useLenis, usePageMeta
│   ├── pages/              # Route-level code-split pages (15 routes + 404)
│   ├── services/           # dataService.ts (Firebase/CMS swap boundary)
│   └── styles/             # fonts.css, tokens.css, global.css
├── submission/             # Hackathon Round 1 documentation kit + Round1_Submission.docx
├── DECISIONS.md            # Architecture & design decision log
├── AI_LOG.md               # Honest AI tool usage log
├── PLACEHOLDERS.md         # Explicit manifest of placeholder slots for InteractUp CMS fill-in
└── vercel.json             # SPA rewrites + security/cache headers
```
