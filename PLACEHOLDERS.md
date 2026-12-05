# Content Placeholders Manifest (`PLACEHOLDERS.md`)

Every intentional placeholder in `src/data/` is listed below so the InteractUp team can drop in verified real-world data with zero guesswork. **No member names, institution names, sponsor logos, prices, dates, or testimonials were fabricated anywhere in the app.**

| File | Key / Section | Current State | What to Fill In |
| :--- | :--- | :--- | :--- |
| `src/data/initiatives.ts` | `placeholder-13`, `placeholder-14` | Clearly marked `status: 'Placeholder'` (`isPlaceholder: true`) | Replace with the remaining verified initiatives beyond the 12 documented on the live site so all 14+ initiatives have official titles, descriptions, and registration links. |
| `src/data/committee.ts` | `Tenure 2025 – 2026` & `Upcoming 2027 – 2028` | Empty arrays showing `"Roster under curation"` empty state | Add verified historical or incoming Core Committee members (name, role, traits, optional compressed portrait path). |
| `src/data/committee.ts` | `Tenure 2026 – 2027` member photos | High-craft monogram emblems | Optionally drop optimized WebP headshots (`<= 40 KB` each) into `public/assets/images/committee/` and add `photoUrl`. |
| `src/data/gallery.ts` | `GALLERY_ITEMS` media embeds | Crisp stage archive cards with verified titles & categories | Add compressed event photos (`WebP`) or official YouTube/Instagram reel embed URLs for playback inside the lightbox. |
| `src/data/impact.ts` | Partner logos & student testimonials | Intentionally omitted (zero fabricated sponsors/testimonials) | Once InteractUp has signed partner permissions and real attributed student quotes, add `PARTNER_LOGOS` and `VERIFIED_TESTIMONIALS` arrays. |
| `src/pages/PortalPreviewPage.tsx` | Mock Leaderboard & Member Stats | Clearly badged **`PREVIEW · SAMPLE DATA`** | Connect to Firebase Firestore / Auth via `src/services/dataService.ts` when launching the authenticated Member Portal. |
| `submission/Round1_Submission.docx` | `[TEAM_NAME]`, `[YOUR_NAME]`, `[PASTE LINK]` | Clearly highlighted placeholder tokens | Fill in your team name, member name, live deployed URL, public GitHub URL, Google Drive folder link, and walkthrough video link before uploading. |
