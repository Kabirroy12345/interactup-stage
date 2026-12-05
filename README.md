<div align="center">

<img src="public/assets/images/logo.png" alt="InteractUp Logo" width="84" height="84" />

# INTERACTUP — "THE STAGE"

### *Where Nervous Talkers Become National Leaders*

**Complete production redesign, interactive voice studio, and live deployment of [interactup.in](https://www.interactup.in)**
*Built for the **InteractUp Nexus National Hackathon (Round 1)***

<p>
  <a href="https://interactup-stage.vercel.app/"><img src="https://img.shields.io/badge/LIVE_DEMO-interactup--stage.vercel.app-00E5FF?style=for-the-badge&logo=vercel&logoColor=060911" alt="Live Demo" /></a>
  <a href="submission/InteractUp_Stage_Walkthrough.mp4"><img src="https://img.shields.io/badge/WALKTHROUGH_VIDEO-1080p_Narrated_MP4-F5B73B?style=for-the-badge&logo=youtube&logoColor=060911" alt="Walkthrough Video" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Lighthouse_Performance-93+-22D3A6?style=flat-square&logo=lighthouse&logoColor=white" alt="Performance 93+" />
  <img src="https://img.shields.io/badge/Accessibility-100-22D3A6?style=flat-square" alt="Accessibility 100" />
  <img src="https://img.shields.io/badge/Best_Practices-100-22D3A6?style=flat-square" alt="Best Practices 100" />
  <img src="https://img.shields.io/badge/SEO-100-22D3A6?style=flat-square" alt="SEO 100" />
  <img src="https://img.shields.io/badge/React-19-0284C7?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Three.js_%2B_GLSL_%2B_Matter.js-Interactive_3D_%26_Physics-F5B73B?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js + Matter.js" />
</p>

[Live Website](https://interactup-stage.vercel.app/) · [30s Speaker Booth](https://interactup-stage.vercel.app/speak) · [Find Your Circle](https://interactup-stage.vercel.app/circles) · [Streak Arena](https://interactup-stage.vercel.app/streak) · [3D Core Committee](https://interactup-stage.vercel.app/committee) · [University Immersion](https://interactup-stage.vercel.app/immersion) · [Submission Kit](submission/)

<br />

<img src="docs/screenshots/01-home-midnight.png" alt="InteractUp The Stage — Midnight Neon Hero" width="100%" />

</div>

---

## Why "THE STAGE"?

InteractUp is a **registered national-level NGO** and student-led leadership & public-speaking movement: **5,000+ members**, **45+ institutions**, **14+ active initiatives**, **400+ casing outlines solved**, **300+ students helped past stage anxiety** — **100% free**.

Instead of a generic SaaS template or sidebar dashboard, the website is engineered as **a stage you walk onto**. Every scroll moves a visitor through six deliberate chapters:

> **`Nervous` → `Brave` → `Seen` → `Connected` → `Leading` → `National`**

- **Signature Visual Identity:** Evolved **Midnight Neon** (`#060911` stage ink, `#00E5FF` electric cyan spotlight, `#F5B73B` achievement gold) paired with a crisp **Daybreak** (`#F7F5F0`) light theme toggle and zero-FOUC persistence.
- **5-Audience Personalization:** A session-persisted top switcher (**Student · College · Brand · Founder · Just curious**) dynamically re-words hero CTAs and re-orders spotlight pathways for each visitor.
- **Production Craft, Not a Demo:** Every ground-truth fact and official outbound link is preserved verbatim; zero sponsors, prices, dates, or testimonials were fabricated; all data sits behind a swap-ready `dataService.ts` boundary built for future Firebase/CMS plug-in.

---

## Visual Tour (Captured Live from Production)

| Midnight Neon (Default Dark) | Daybreak (Light Theme Toggle) |
| :---: | :---: |
| <img src="docs/screenshots/01-home-midnight.png" alt="Midnight Neon Hero" width="100%" /> | <img src="docs/screenshots/02-home-daybreak.png" alt="Daybreak Light Hero" width="100%" /> |
| **30-Second Speaker Booth (On-Device Scorecard)** | **Streak Pause-Shield Simulator & LinkedIn Builder** |
| <img src="docs/screenshots/03-speak-booth-scorecard.png" alt="Speaker Booth Scorecard" width="100%" /> | <img src="docs/screenshots/04-streak-simulator.png" alt="Streak Simulator" width="100%" /> |
| **National Core Committee (3D Procedural Orbit)** | **University Immersion Program (New Delhi Edition)** |
| <img src="docs/screenshots/05-committee-3d.png" alt="Core Committee 3D Orbit" width="100%" /> | <img src="docs/screenshots/06-immersion-delhi.png" alt="University Immersion New Delhi" width="100%" /> |
| **Live Stage Poll, Reaction Bursts & Phone Mini-Quiz** | **Impact Reach Simulator & Live SVG Sparklines** |
| <img src="docs/screenshots/08-live-stage-labs.png" alt="Live Stage Poll and Phone Mockup Quiz" width="100%" /> | <img src="docs/screenshots/09-reach-simulator-physics.png" alt="Reach Simulator and Live Sparklines" width="100%" /> |

<div align="center">
  <img src="docs/screenshots/07-mobile-responsive.png" alt="Mobile 390px Responsive Showcase" width="92%" />
  <br />
  <sub><em>Verified at 390px, 768px, and 1440px — zero horizontal overflow, touch-friendly controls, adaptive mobile performance.</em></sub>
</div>

---

## Verified Lighthouse Mobile & QA Benchmarks

Measured directly against the production bundle via headless Lighthouse Mobile CLI and live browser QA on `https://interactup-stage.vercel.app/`:

| Category / Metric | Target | Measured Score | Engineering Highlight |
| :--- | :---: | :---: | :--- |
| **Lighthouse Mobile Performance** | `>= 90` | **`93 / 100`** | WebGL, Matter.js & confetti strictly lazy-loaded (`LCP 0.8s`, `CLS 0.000`, `Speed Index 1.1s`) |
| **Lighthouse Mobile Accessibility** | `>= 95` | **`100 / 100`** | Semantic landmarks, WCAG AA+ contrast, 40px+ touch targets, keyboard nav & reduced-motion support |
| **Lighthouse Mobile Best Practices** | `>= 95` | **`100 / 100`** | Zero console errors, zero failed network requests, security headers in `vercel.json` |
| **Lighthouse Mobile SEO** | `100` | **`100 / 100`** | Preserved exact SEO tags, custom OG image (`1200×630`), NGO JSON-LD, `sitemap.xml`, `robots.txt` |
| **Largest Contentful Paint (LCP)** | `< 2.5s` | **`0.8s`** | Never blocks first paint on WebGL; initial Home CSS is `10.1 kB` gzipped |
| **Cumulative Layout Shift (CLS)** | `< 0.10` | **`0.000`** | Preloaded self-hosted Latin `.woff2` fonts + CSS layout containment (`contain: layout paint size`) |
| **Responsive QA (`390 / 768 / 1440px`)** | `0px overflow` | **`PASS (8/8)`** | Direct SPA reloads verified HTTP `200` on Vercel across all routes |

---

## Complete Feature Matrix

### Tier 1 — Flagship Production Experiences
| Feature | Live Route | Key Capabilities |
| :--- | :--- | :--- |
| **Cinematic Home ("THE STAGE")** | [`/`](https://interactup-stage.vercel.app/) | 5-audience switcher, lazy R3F **Voice Particle Field** (pointer + opt-in mic FFT; zero-TBT mobile fallback), kinetic hero, animated stat counters, pinned 6-chapter Scroll Story, marquee, live competitions & announcements |
| **30-Second Speaker Booth** | [`/speak`](https://interactup-stage.vercel.app/speak) | Real Web Audio `AnalyserNode` waveform, Web Speech API live captions, 30s countdown, random prompt generator, on-device Fluency Score (`40% Pace + 35% Filler Cleanliness + 25% Relevance`), inline `<mark>` filler highlights, 1080×1080 Canvas PNG scorecard export, WhatsApp booth share, automatic **Typed / Pasted Fallback Mode**, explicit *"Your audio never leaves your device."* guarantee |
| **Find Your Circle Matcher** | [`/circles`](https://interactup-stage.vercel.app/circles) | Animated 3-question flow (profile, priority, weekly rhythm) mapped directly to verified InteractUp circles and live registration links |
| **Streak Arena & LinkedIn Builder** | [`/streak`](https://interactup-stage.vercel.app/streak) | Interactive 6-tier **loss-pauses-never-resets** simulator (`Bronze II` → `Gold I`), LinkedIn-verifiable Certificate ID preview, and zero-API 3-tone LinkedIn Portfolio Builder with live preview & one-click copy |
| **National Core Committee & Vault** | [`/committee`](https://interactup-stage.vercel.app/committee) · [`/committee/benefits`](https://interactup-stage.vercel.app/committee/benefits) | Procedural React Three Fiber 3D orbital stage + 2D grid switch, Tenure tabs (`2026–2027` live roster + `"Roster under curation"` empty state), interactive unlock-style Benefits Vault (7 faithful charter privileges), and Volunteer confirmation modal opening WhatsApp `+91 83838 48516` with exact prefilled Round 1 inquiry |
| **Impact & Brand Partnerships** | [`/impact`](https://interactup-stage.vercel.app/impact) | Verified reach counters, Brand & College collaboration formats, prefilled WhatsApp / `mailto:` inquiry builder (strictly zero fabricated sponsors, prices, or testimonials) |
| **Unified Join Hub** | [`/join`](https://interactup-stage.vercel.app/join) | Single hub uniting every official WhatsApp community, Google Form, Volunteer flow, and interactive **Campus Chapter Request** builder |

### Tier 2 & Tier 3 — Full Ecosystem Depth
- **14+ Initiatives Explorer ([`/initiatives`](https://interactup-stage.vercel.app/initiatives)):** Category filters, instant search, and clearly labelled placeholder slots catalogued in [`PLACEHOLDERS.md`](PLACEHOLDERS.md).
- **Live Experience Gallery ([`/gallery`](https://interactup-stage.vercel.app/gallery)):** Filters (`Leader Talks`, `Debates & Battles`, `Reels & Clips`, `Workshops & Meetups`) + keyboard-accessible Lightbox (`Esc`, `←`, `→`).
- **Announcements Feed ([`/announcements`](https://interactup-stage.vercel.app/announcements)):** Mrs. Shweta Shukla's 4-seat Fluency Chapters, Bangalore Connect Circle Meetup, and the 5,000+ Members Milestone.
- **University Immersion — New Delhi Edition ([`/immersion`](https://interactup-stage.vercel.app/immersion)):** Native React rebuild (replacing the legacy iframe) with pedagogy stages, 12 competencies, 10 filterable Strategic Mind Games, expandable Delhi landmarks, 4-tab itinerary, live **Cohort Budget Estimator**, and WhatsApp proposal generator.
- **Startup Launchpad, Mind Nutrients & Competitions ([`/launchpad`](https://interactup-stage.vercel.app/launchpad)):** MVP testing, Co-Founder Pitch form, invite-only 6–7 builder 10-minute Mind Nutrients rooms, and Active Competitions board.
- **Interactive & Motion Craft Layer:**
  - **WebGL Liquid Ink Shader + 3D Auditorium Crowd + Particle Logo** (lazy-loaded React Three Fiber + GLSL responding to pointer, scroll, and opt-in mic amplitude)
  - **Variable-Font Reactive Headline** (`Bricolage Variable` shifting `wght` & `wdth` with cursor proximity and scroll velocity) & **Stage Mic-Check Countdown (`03 → 02 → 01 → ON AIR`)**
  - **Scroll-Driven Craft:** Direction-aware velocity marquee, scramble/decode stat counters, scroll-drawn SVG signal cable + sticky stacking story cards, fluid expanding Bento pillars, and 3D Spotlight tilt cards
  - **Real-Time Stage Labs:** Live Stage Poll (confetti burst + `BroadcastChannel` cross-tab sync), Stage Reaction Bursts, Working Interactive Phone Mockup running a 3-step Stage Readiness Mini-Quiz, Multi-Tab Ghost Cursors (`BroadcastChannel`), and an interactive **Impact Reach Simulator** with live SVG sparklines (`/impact`)
  - **Delight & Tactile Details:** Circular View-Transition theme reveal expanding from the exact click coordinates, Web Audio procedural micro-sounds (muted by default), **Streaming Stage Concierge** inside `Ctrl/⌘+K`, Context-Aware desktop cursor, Stage-Clock circular scroll progress ring, Konami code / triple-click logo **Encore Confetti Easter Egg**, and a lazy-loaded **Matter.js Physics Playground** inside the footer!
- **Stretch UX Upgrades:** Global **Command Palette (`Ctrl/⌘+K`)**, **English / हिन्दी (`EN`/`हिं`) UI toggle**, **Member Portal Preview ([`/portal-preview`](https://interactup-stage.vercel.app/portal-preview), clearly badged `PREVIEW`)**, shimmer skeleton route loader, legacy route aliases, and custom **404** backstage page.

---

## Architecture & CMS-Ready Data Layer

```mermaid
flowchart TB
    UI["Lazy Route Pages (15 routes + 404)<br/>React 19 · Tailwind v4 · Framer Motion"]
    CTX["AppContext<br/>Theme (Midnight/Daybreak) · Audience (5) · Locale (EN/HI) · Cmd+K"]
    TIER["useDeviceTier() Adaptive Gate<br/>Desktop GPU -> Lazy R3F 3D | Mobile/Reduced-Motion -> Zero-TBT Lite"]
    DAL["src/services/dataService.ts<br/>Typed Repository Interface (Swap-Ready for Firebase / Headless CMS)"]
    DATA["src/data/*.ts<br/>12 Verified Ground-Truth Datasets (Zero Secrets, Zero Admin Console)"]
    BOOTH["On-Device Audio Engine (/speak)<br/>Web Audio AnalyserNode + Web Speech API + Canvas PNG Exporter"]

    UI --> CTX
    UI --> TIER
    UI --> DAL
    UI --> BOOTH
    DAL --> DATA
```

---

## Preserved Official Outbound Links

All official InteractUp outbound links are preserved verbatim:
- **Official WhatsApp Community:** `https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0`
- **Direct Admin WhatsApp:** `https://wa.me/918383848516` (`+91 83838 48516`)
- **NGO Volunteer Flow:** Prefills exact Round 1 selection inquiry to `+91 83838 48516`
- **Speaker Booth Share Group:** `https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t`
- **Co-Founder Pitch Form:** `https://forms.gle/HYiU5XBBmQqhFTzx6`
- **Mind Nutrients Invite Form:** `https://forms.gle/HPDf9FKAobU9k91t7`

---

## Walkthrough Video & Hackathon Submission Kit

Everything for Round 1 judging is packaged inside [`submission/`](submission/):
- [`submission/InteractUp_Stage_Walkthrough.mp4`](submission/InteractUp_Stage_Walkthrough.mp4) — Narrated 1080p HD live walkthrough recorded directly from `https://interactup-stage.vercel.app/`
- [`submission/Round1_Submission.docx`](submission/Round1_Submission.docx) — Formatted submission dossier with tables, clickable links, Lighthouse metrics & AI disclosure
- [`submission/PROJECT_DOCUMENTATION.md`](submission/PROJECT_DOCUMENTATION.md) — Concept, audience strategy, design decisions, technical challenges & deployment roadmap
- [`submission/TOOLS_AND_AI_DISCLOSURE.md`](submission/TOOLS_AND_AI_DISCLOSURE.md) — Transparent library, framework & AI usage disclosure
- [`submission/WALKTHROUGH_SCRIPT.md`](submission/WALKTHROUGH_SCRIPT.md) — Timestamped demo script
- [`DECISIONS.md`](DECISIONS.md) · [`AI_LOG.md`](AI_LOG.md) · [`PLACEHOLDERS.md`](PLACEHOLDERS.md)

---

## Local Development & Deployment

```bash
# Clone the repository
git clone https://github.com/Kabirroy12345/interactup-stage.git
cd interactup-stage

# Install dependencies
npm install

# Run local dev server
npm run dev

# Type-check & build production bundle
npm run build

# Lint codebase (oxlint)
npm run lint

# Preview production dist/ locally
npm run preview

# Deploy directly to Vercel (SPA rewrites & cache headers in vercel.json)
npx vercel --prod
```

<details>
<summary><strong>Project Directory Structure</strong></summary>

```text
interactup-stage/
├── docs/screenshots/       # 7 live production screenshots embedded in this README
├── public/
│   ├── assets/images/      # Optimized logo.png & badge.png from interactup.in
│   ├── fonts/              # Preloaded self-hosted Latin WOFF2 fonts (zero CLS)
│   ├── favicon.svg         # Custom stage-wave emblem
│   ├── og-image.png        # 1200x630 Open Graph social card
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/         # layout/, stage/, booth/, committee/, ui/
│   ├── context/            # AppContext.tsx
│   ├── data/               # 12 typed ground-truth datasets
│   ├── hooks/              # useDeviceTier, useLenis, usePageMeta
│   ├── pages/              # 15 lazy-loaded route pages + NotFoundPage
│   ├── services/           # dataService.ts (Firebase/CMS swap layer)
│   └── styles/             # fonts.css, tokens.css, global.css
├── submission/             # Round1_Submission.docx, narrated 1080p MP4 & docs
├── DECISIONS.md
├── AI_LOG.md
├── PLACEHOLDERS.md
└── vercel.json
```

</details>
