# Tools, Libraries & AI Disclosure (`TOOLS_AND_AI_DISCLOSURE.md`)

In accordance with hackathon transparency guidelines, below is the complete, honest inventory of every library, framework, hosting tool, and AI system used in building this entry.

## 1. Frameworks & Libraries
| Category | Package / Tool | Purpose |
| :--- | :--- | :--- |
| **Build & Core** | Vite 8, React 19, TypeScript 7, Tailwind CSS v4 (`@tailwindcss/vite`) | Fast SPA bundling, strict type safety, utility styling, manual vendor chunking |
| **Routing** | `react-router-dom` v7 | Semantic multi-route architecture with lazy-loaded route chunks & legacy path aliases |
| **3D & Physics** | `three`, `@react-three/fiber` v9, `@react-three/drei` v10, `matter-js`, `canvas-confetti` | Procedural GLSL liquid shader, 3D auditorium crowd, particle logo, 3D orbital committee, lazy footer physics playground & confetti bursts |
| **Motion & Scroll** | `framer-motion`, `gsap`, `lenis`, View Transitions API | Interactive UI transitions, smooth desktop scrolling, circular theme reveal & reduced-motion support |
| **Icons** | `lucide-react` | Crisp, accessible SVG iconography |
| **Typography** | `@fontsource/bricolage-grotesque`, `@fontsource-variable/bricolage-grotesque`, `@fontsource/plus-jakarta-sans`, `@fontsource/jetbrains-mono` | Self-hosted preloaded Latin WOFF2 + variable display font (`wght`/`wdth`) for zero-CLS kinetic headlines |
| **Browser Web APIs** | Web Audio API (`AnalyserNode` + procedural SFX), Web Speech API, `BroadcastChannel`, HTML5 `<canvas>`, Vibration API | 100% on-device Speaker Booth, muted-by-default UI micro-sounds, multi-tab live poll/reaction/ghost-cursor sync, PNG export & mobile haptics |
| **Quality & QA** | `oxlint`, Lighthouse CLI, Chrome DevTools headless audit | Static linting and real mobile Performance/Accessibility/Best-Practices/SEO verification |
| **Hosting Target** | Vercel (`vercel.json` with SPA rewrites & immutable asset caching) | Zero-backend static edge hosting ready for custom domain `interactup.in` |
| **Submission Docx** | Python 3.13 + `python-docx` + Pillow (`PIL`) | Programmatic generation of `Round1_Submission.docx`, OG image generation (`og-image.png`), and PNG asset optimization |

## 2. AI Tools & Models Used
| AI Tool / Model | How It Was Used | Human Oversight & Verification |
| :--- | :--- | :--- |
| **Antigravity Agentic Coding Assistant (Google Gemini model)** | Assisted with Phase 0 live-site reconnaissance, Phase 1 architecture planning, React/TypeScript/Three.js implementation, responsive & Lighthouse optimization, and submission documentation drafting. | Every route, interactive flow, outbound link, and ground-truth fact was verified against the live site crawl (`content_inventory.md`), tested across `390px`/`768px`/`1440px` viewports in a real browser, and validated via live Lighthouse mobile runs (`100/100/100/100`). |

## 3. Data Integrity & Privacy Statement
- **Zero fabricated facts:** No member names, institution names, sponsor logos, prices, dates, or testimonials were invented. All open content slots are explicitly listed in `PLACEHOLDERS.md`.
- **Zero backend secrets:** The legacy Firebase admin console was intentionally excluded.
- **On-device audio privacy:** The 30-Second Speaker Booth processes audio strictly inside the user's browser; zero audio or transcript data is sent to any external API or server.
