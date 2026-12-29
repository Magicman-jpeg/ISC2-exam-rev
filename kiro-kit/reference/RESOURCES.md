# Resource catalogue (sorted 28 Dec 2026)

The user collected these resources. They are sorted by what each one is for. A frontend resource
listed here was not necessarily used in the ISC2 site. "Used" means the redesign applied it.

## Frontend: used in the ISC2 site

| Resource | How it was applied |
|---|---|
| bryl-minimal-design skill | Visual system (see bryl-minimal-SKILL.md) |
| Duolingo skills (github.com/HKTITAN/duolingo/tree/main/skills) | Interaction and motivation layer |
| Anthropic frontend-design skill | Design reference |
| Taste Skill, Impeccable, awesome-design-md | Design review vocabulary |
| Vercel Web Interface Guidelines | Review checklist |
| "AI design slop indicators" list | Restraint caps (see REDESIGN-ADDENDUM.md) |
| Primitives advice (menus, modals) | Native `<dialog>`, `<details>`, popover |
| Ponytail (least code) | No new libraries |
| Lazy loading, cwebp | Deferred scripts, lazy data, WebP or SVG only |
| Legal checklist prompt | Privacy note only. The site is free and collects no data, so terms, refund and cookie pages would be inaccurate |

## Frontend: not used, kept for other projects

| Resources | Good for | Why not in the study site |
|---|---|---|
| three.js, react-three-fiber, Spline, pmndrs/postprocessing, Spark, Canvas UI, img2threejs, meshoptimizer, rapier | 3D scenes, games | Heavy WebGL with no study value |
| shadergradient, liquid-glass-js, liquid-logo, Pokémon Cards CSS | Hero and brand effects | Clash with the monochrome look |
| GSAP, anime.js, motion.dev | Complex animation | CSS covers the site's needs |
| Pretext, svg-pan-zoom | Editorial layout, zoomable diagrams | Not needed yet |
| Vite | Fast dev builds | The site has no build step on purpose |
| Kokonut UI, Cult UI, Skiper UI, Vengeance UI, Animmaster, 21st.dev MCP, bklit (charts), ui.watermelon.sh | Component libraries, mostly React | Static vanilla-JS site |
| Stageshow skill, huashu-design | Faux UI stills, design tooling | Not needed |
| refero styles, designreviewed.com, aresluna UI style guides, Consumer Aesthetics Research Institute, transhumans.xyz, thiings.co | Visual inspiration | Fits a portfolio better |
| Portfolio sites listed under "pro" (rhyiuk, jvhlr, kurtantonico, porterrobinson, obys, exoape, cydstumpel and others) | Portfolio inspiration: Win95 windows, terminal UIs, ASCII faces, scroll transitions | Fits a portfolio better |
| Kaomoji | Playful text accents | Not needed |

## Assets (check each item's licence before use)

| Resources | Notes |
|---|---|
| Met Museum, Rijksmuseum, NYPL, artvee, oldbookillustrations, heritagetype, letterform archive, archives.design, eMuseum Swiss posters, gurafiku | Many items are public domain, but check each item. "Online" does not mean free to use |
| imagetopaper.com | Collage and texture tool |
| pixabay, mixkit | Free licences with conditions. Read them |
| KHInsider, sounds.spriters-resource, pardallgames library, Katamari models, noclip.website, titlescream, 80s title screens, arcade flyer archive, webamp skins | Mostly rips of copyrighted games. Use them for reference and moodboards, not shipped assets |
| OCRemix, itch.io, soundeffect-lab | Licence varies per item |
| Frutiger Aero archive (archive.org) | Aesthetic reference |
| Sound cleanup chain: de-clip, de-reverb, denoise, de-ess, de-hum, normalize, compress | Audio editing steps, not resources |

## AI harness and agent tooling (not frontend)

| Resource | What it is |
|---|---|
| Agent-Reach | CLI for an agent to read Twitter, Reddit, YouTube and GitHub |
| graphify, icm-architect | Codebase mapping for agents |
| Claude Mem, Agent Memory, Open Viking | Persistent memory and context |
| Obsidian skill | Linked notes as a second brain |
| Code Review (five parallel reviewers) | Multi-agent review. This kit's converge loop does the same job |
| Browser Use, Playwright CLI, Lighthouse | Browser automation and audits |
| Scientific Agent Skills, Anthropic Cybersecurity Skills, Diagram Design | Skill packs |
| Awesome Harness Engineering | Orchestration patterns |
| OpenBot, Orca, Harness | Multi-agent runners. Unverified: check the repo and its activity before installing |
| Manus | Hosted agent for sites and slides |
| OmniVoice | Open-source text-to-speech and voice cloning |
| Higgsfield | AI video |
| uv | Fast Python package manager (it replaces pip; matplotlib is a library it installs, not an alternative) |
| JYJT | Turns old phones into one big screen |

## Use with care

| Resource | Risk |
|---|---|
| Ditto, Craft Anything | Clone other websites. Fine for learning. Publishing a copy risks copyright on layout, art and text |
| Strix | AI penetration tester. Run it only against apps you own or are authorised to test |
| Incognition | Multiple browser identities. Creating multiple accounts often breaks site terms |
| Ponytail "130K stars, 50% savings" | Unverified marketing claims |
| D&D "elder wizard" prompt | Known jailbreak for dangerous chemistry. Do not use |

## Prompt templates (not frontend)

Lyra prompt optimizer, "Objective Execution Mode", "pretend you are GPT-4", the beginner
roadmap prompt, the confidence-footnote prompt, the strict writing-style rules, the
image-to-fictional-brand prompt, and the Everskies pixel-art prompt. None are frontend
resources. The useful ideas from them (verify, don't guess; plain writing; state uncertainty)
already sit in AGENTS.md.

## Excluded

Personal data the user pasted (address, phone, email) was deliberately left out of this kit.
