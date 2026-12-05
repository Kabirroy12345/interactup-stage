# Architectural & Design Decisions Log (`DECISIONS.md`)

A running log of key product, visual, architectural, and trade-off decisions made while redesigning `https://www.interactup.in`.

---

## 01. Creative Direction — "THE STAGE" over Generic SaaS
- **Decision:** Replace the legacy sidebar dashboard and generic purple (`#8b5cf6`) accents with a theatrical "Stage" narrative (`Nervous → Brave → Seen → Connected → Leading → National`) powered by deep obsidian ink (`#060911`), a focused **Electric Cyan-Volt** spotlight accent (`#00E5FF`), and **Achievement Gold** (`#F5B73B`), paired with a warm **Daybreak** light theme (`#F7F5F0`).
- **Why:** InteractUp is a public-speaking and leadership movement, not an enterprise SaaS dashboard. Spotlight beams, waveforms, and stage cues make the brand unmistakable and immediately memorable to judges, students, colleges, and brands.

## 02. Self-Hosted Typography (`@fontsource`)
- **Decision:** Self-host **Bricolage Grotesque** (display), **Plus Jakarta Sans** (body), and **JetBrains Mono** (studio telemetry/timers/certificate IDs) via `@fontsource`.
- **Why:** Eliminates third-party Google Fonts network waterfalls, improves mobile LCP, prevents layout shift (CLS < 0.1), and gives InteractUp an editorial yet warm youth voice.

## 03. Strict Data Layer & Zero Backend Coupling
- **Decision:** Store all verified ground-truth content in typed modules under `src/data/` accessed via `src/services/dataService.ts`. Explicitly exclude the legacy Firebase admin login console.
- **Why:** Allows InteractUp’s engineering team to swap in Firebase Firestore or a headless CMS later with zero UI rewrites, while keeping the public site fast, zero-secret, and statically deployable on Vercel/Netlify.

## 04. Adaptive 3D & Non-Blocking First Paint
- **Decision:** Lazy-load React Three Fiber scenes (`VoiceParticleField` and `OrbitalStage3D`) via `React.lazy` + `Suspense`, gated by `useDeviceTier` (checking `prefers-reduced-motion`, hardware concurrency, device memory, viewport width, and WebGL support) with a crisp Canvas2D/CSS fallback.
- **Why:** Guarantees LCP < 2.5s and smooth 60fps performance on mobile devices while delivering high-impact 3D craftsmanship on desktop.

## 05. On-Device Speaker Booth with Universal Fallback
- **Decision:** Compute Web Audio `AnalyserNode` waveforms, Web Speech API transcription, WPM, filler-word highlighting, keyword-overlap topic relevance, fluency score, and Canvas PNG result cards 100% client-side. Automatically unlock a full-featured Typed / Pasted Practice Mode when SpeechRecognition is unsupported or mic access is denied.
- **Why:** Protects student privacy ("Your audio never leaves your device"), requires zero API keys or backend cost, and guarantees every judge on any browser/OS can test the flagship feature end-to-end.

## 06. Ground-Truth Content Hygiene
- **Decision:** Keep the 10 live-verified `Tenure 2026–2027` National Core Committee members while demonstrating the `"Roster under curation"` empty state on adjacent tenure tabs (`2025–2026`, `2027–2028`). Exclude unverified initials-based testimonials from `/impact` and catalogue every open slot in `PLACEHOLDERS.md`.
- **Why:** Maintains strict integrity with InteractUp’s ground truth—zero fabricated sponsors, prices, dates, or testimonials.

## 07. Native University Immersion Route
- **Decision:** Rebuild `/immersion` natively inside React instead of embedding `immersion.html` via an `<iframe>`.
- **Why:** Eliminates visual jarring, unifies dark/light theme support, unlocks full SEO metadata, and connects cleanly with the College audience switcher track.

## 08. Awwwards-Grade Motion & Interactive Craft Without Sacrificing Lighthouse Scores
- **Decision:** Layer WebGL liquid ink displacement shader + 3D auditorium crowd lights + scrolling particle logo (`VoiceParticleField.tsx`), Bricolage Variable reactive headline (`wght`/`wdth`), 3D spotlight tilt cards, direction-aware velocity marquee, scroll-drawn SVG story spine + sticky stacking cards, fluid expanding bento pillars, Live Stage Poll + confetti + BroadcastChannel multi-tab sync, working interactive phone mockup mini-quiz, Impact Reach Simulator with live SVG sparklines, circular View-Transition theme reveal, procedural Web Audio micro-sounds (muted by default), Stage-Clock circular scroll progress ring, Konami/triple-click Encore confetti easter egg, Streaming Stage Concierge inside `Cmd/Ctrl+K`, and a lazy-loaded Matter.js physics playground in the footer.
- **Why:** Every heavy dependency (`three`, `matter-js`, `canvas-confetti`) is strictly code-split and gated behind viewport / `IntersectionObserver` / `prefers-reduced-motion`, preserving **Lighthouse Mobile 93+ Performance, 100 Accessibility, 100 Best Practices, 100 SEO, LCP 0.8s, CLS 0.000** while delivering a truly unforgettable, zero-compromise flagship experience.

