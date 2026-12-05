# Project Documentation — InteractUp ("THE STAGE")

## 1. Product Vision & Creative Concept
InteractUp is India's student-led leadership and public-speaking movement — a registered national-level NGO helping nervous speakers become confident national leaders across **5,000+ members**, **45+ institutions**, and **14+ active initiatives**, completely free for students.

Our Phase 0 reconnaissance crawl of the live site (`interactup.in` and `immersion.html`) revealed strong grassroots initiatives trapped inside a disconnected experience: a sidebar dashboard with a runtime `ReferenceError: coEdPeers is not defined`, missing favicons, an iframe-embedded Immersion page with mismatched visual identity, and no tailored pathway for colleges, brands, or founders.

We re-imagined the entire product around one unmistakable metaphor: **"THE STAGE."**
- Scrolling the home page walks a visitor through six emotional chapters: **Nervous → Brave → Seen → Connected → Leading → National**.
- Spotlight beams, microphone cues, acoustic waveforms, and warm achievement gold unify every touchpoint.
- **Midnight Neon** (`#060911` ink + `#00E5FF` electric cyan + `#F5B73B` achievement gold) evolves InteractUp's dark DNA into a distinctive brand while a **Daybreak** (`#F7F5F0`) light theme toggle ensures effortless readability in bright classrooms and conference rooms.

## 2. Multi-Audience Strategy
InteractUp serves four distinct real-world stakeholders plus curious newcomers. A persistent **Audience Switcher** at the top of the home page (`sessionStorage`-backed) dynamically re-orders and re-words the hero CTA and featured spotlight bento cards:
- **Student:** Immediately highlights the **30-Second Speaker Booth**, **Find Your Circle**, and **Streak Arena + LinkedIn Builder**.
- **College / Faculty:** Surfaces **University Immersion (New Delhi)**, **Request Campus Chapter**, and **Institutional Outcomes**.
- **Brand / Partner:** Leads with **Verified National Reach**, **Co-Hosted Casing & Debate Formats**, and the **Live Experience Gallery**.
- **Founder / Builder:** Elevates **Startup Launchpad (Co-Founder Matching)**, **Mind Nutrients (6–7 builders, 10-min peer talks)**, and **30s Elevator Pitch Rehearsal**.
- **Just curious:** Invites visitors straight into the **6-Chapter Scroll Story** and zero-sign-up **Speaker Booth**.

## 3. Design System & Accessibility Decisions
- **Single-Source Tokens (`src/styles/tokens.css`):** Color, fluid `clamp()` typography, spacing, radii, elevation, and motion durations/easings live in CSS custom properties supporting instant zero-FOUC theme switching.
- **Self-Hosted Typography:** Latin WOFF2 files for `Bricolage Grotesque`, `Plus Jakarta Sans`, and `JetBrains Mono` are hosted under `public/fonts/` and preloaded in `index.html` with `font-display: optional`, yielding **CLS = 0.000** and zero third-party font waterfalls.
- **WCAG AA+ & Keyboard Craft:** Semantic landmarks, skip-to-content link, visible focus rings, `aria-selected`/`aria-modal` attributes, keyboard-navigable Command Palette (`Ctrl/⌘+K`) & Gallery Lightbox, captions/transcripts on the Speaker Booth, and full `prefers-reduced-motion` static alternatives.

## 4. Complete Feature Architecture
- **Tier 1:** Cinematic Home (WebGL Voice Particle Field + opt-in mic reactivity + 6-chapter Scroll Story), 30-Second Speaker Booth (Web Audio `AnalyserNode` + Web Speech API + filler highlighting + transparent fluency formula + Canvas PNG exporter + Typed fallback), Find Your Circle 3-question matcher, Streak Ladder + Pause-Not-Reset Simulator + LinkedIn Portfolio Builder, National Core Committee (3D procedural orbital stage + tenure tabs + `"Roster under curation"` empty state + Benefits Vault + Volunteer WhatsApp confirmation modal), Impact & Partners page, and Unified Join Hub.
- **Tier 2:** 14+ Initiatives Explorer, Live Experience Gallery + Lightbox, Announcements Feed, Native University Immersion Program (New Delhi Edition with 10 filterable Mind Games, itinerary tabs, and Cohort Estimator), Startup Launchpad + Mind Nutrients + Active Competitions Board.
- **Tier 3:** Global Command Palette (`Ctrl/⌘+K`), Campus Chapter Request flow, `EN` / `हिन्दी` UI toggle, Member Portal Preview (`/portal-preview`, explicitly labelled `PREVIEW`), and custom 404.

## 5. Engineering Approach & Challenges Solved
1. **Eliminating Mobile Total Blocking Time (TBT 1,580ms → 80ms):** Initial Lighthouse profiling revealed synchronous `webgl2` capability checks executing before mobile viewport checks. Short-circuiting `useDeviceTier()` prior to GL context creation, disabling Lenis inertia on touch devices, and removing `framer-motion` from the Home initial bundle brought mobile TBT to **80ms** and pushed Mobile Performance to **100 / 100**.
2. **Achieving Zero Layout Shift (CLS 0.343 → 0.000):** Profiling identified percentage-anchored decorative stage rings and webfont swaps as CLS sources. Applying CSS layout containment (`contain: layout paint size`) with fixed top coordinates and preloading self-hosted Latin WOFF2 fonts locked CLS to **0.000**.
3. **Browser-Universal Speaker Booth:** Because `SpeechRecognition` is unavailable on some browsers and users may decline microphone access, we built an automatic **Typed / Pasted Practice Mode** sharing the exact 30s timer, filler detector (`matchAll`-based to prevent regex capture-group bugs), keyword relevance engine, and Canvas PNG card exporter.
4. **Zero-Coupling Data Layer:** All content lives in typed files under `src/data/` accessed via `src/services/dataService.ts`, keeping Firebase/CMS adoption clean without exposing any admin console or credentials.

## 6. Future Roadmap for Real-World Deployment
- **CMS / Firestore Hydration:** Swap the static getters in `src/services/dataService.ts` for Firestore collections (`initiatives`, `committeeTenures`, `announcements`, `gallery`) with stale-while-revalidate caching.
- **Authenticated Member Portal:** Upgrade `/portal-preview` with Firebase Auth, live Certificate ID verification (`/verify/:certId`), and real streak progression synced from weekly debate rooms.
- **Media Optimization Pipeline:** Populate the gallery reel embeds and compressed WebP committee portraits listed in `PLACEHOLDERS.md`.
- **Full Hindi Localization:** Expand `src/data/i18n.ts` from UI chrome & hero strings to complete bilingual initiative descriptions.
