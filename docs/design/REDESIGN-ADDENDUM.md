# Redesign addendum (28 Dec 2026)

This amends the brief for the bryl-minimal + Duolingo restyle. The user sent a large resource
list after the brief was written, and the orchestrator sorted it. Everything here is a decision,
not an open question. The original brief still applies wherever this file is silent.

## 1. AI-slop restraint caps on bryl-minimal

The user supplied a list of "AI design slop indicators": tags and pills, section numbering,
zero-padded "01" labels, eyebrows, ALL CAPS subtitles, excessive mono fonts, overused dividers,
bordered containers, dithering, gradient backgrounds, periods in titles, verbose text, and lists
whose last item breaks the parallel structure.

bryl-minimal uses several of these. Apply bryl with these caps:

- Number things only where the number means something. ISC2 domain numbers and objective IDs
  (Domain 1, 1.2) are real. Decorative "01 —" labels are not. Prefer
  "domain 1 — security principles".
- Use mono uppercase micro-labels only for metadata such as timers, counts and tags. Never use
  them for subtitles or body text.
- Use pills only where they carry meaning, such as the domain, new-in-2026 and provenance badges.
- Use the halftone accent at most once per page, and never on the quiz, learn or mock study
  surfaces.
- No gradient backgrounds. No periods in titles.

The PR body must include a "slop audit" section that lists each indicator and how the site
handles it.

## 2. Vercel Web Interface Guidelines

Use them as a review checklist. Find the real source through `gh api` or a search tool. Do not
paraphrase them from memory. If you cannot find them, say so.

## 3. Native primitives over custom JS

Build modals, the mobile menu and disclosure widgets with native elements: `<dialog>`,
`<details>`, the `popover` attribute and real `<button>` elements. The user flagged mobile menus
that break and modals that will not close as common failures. Test Escape-to-close and the
mobile menu's focus handling specifically.

## 4. No new libraries

The resource list mentions anime.js, motion.dev and GSAP. Do not add them. Do all motion with CSS
transitions and the Web Animations API. The Ponytail "least code" principle applies.

## 5. Performance

- Defer non-critical scripts.
- Add `loading="lazy"` to every image.
- Load only the question and explainer data each page needs.
- Use SVG or WebP for any new raster asset.

Lighthouse cannot run in this sandbox because there is no browser. List it in the user's manual
checklist instead.

## 6. Privacy and third parties

- Self-host the fonts, as the brief already decided. Google Fonts also sends visitors' IP
  addresses to Google, which is a second reason to avoid it.
- Add no new third-party embeds, trackers or analytics.
- Add a short plain-language privacy note, either as a section or as a small page linked from
  the footer. It must say that the site stores progress only in the browser's localStorage,
  sends nothing to any server, sets no cookies, and loads Tailwind from a CDN.
- Do not add terms, refund or cookie-consent pages. The site is free, sells nothing and collects
  no personal data, so those pages would be inaccurate boilerplate.

## 7. Out of scope

These are explicitly excluded. They break the static no-build constraint, clash with bryl's
monochrome look, or add load to a site the user is cramming on:

- three.js, react-three-fiber, Spline and WebGL shaders
- shadergradient, liquid-glass and liquid-logo
- Pokémon-card holographic effects
- Vite or any other build step
- 3D or retro asset packs

Keep the existing synthesized WebAudio sounds. Add no downloaded sound files: each clip would
need its licence checked, and synthesized sounds need none.
