# DESIGN.md — reference for the next UI pass

> **Update 2026-12-16:** the home page now follows the bpco.kr / niccolomiranda.com direction instead of the dark-glass proposal below. See section 0. Sections 1–8 are kept as background; where they conflict, section 0 wins.

## 0. Current direction: "paper object" hero
Measured on the two references:
- **bpco.kr**: pale-grey scene (loader is black with a mono "LOADING 88%" bar), a 3D curved poster on a kiosk with a dark cap, huge all-caps Helvetica-style type (~100px, -1px tracking), outline pill tags, PP Supply Sans/Mono at 17px, white `#fff` / ink `#121212`.
- **niccolomiranda.com**: warm paper sheet `#cdc6be` on charcoal `#1d1d1b`, ink `#1d1d1b`, paper grain, a condensed display serif at ~300px with negative tracking, tiny serif body, hairline rules, two canvases.
Both use paid fonts; we use Inter Tight (sans) and JetBrains Mono as free stand-ins.

Implemented in `src/landing/`: `PaperHero.tsx` (three.js curved sheet, pointer tilt, one intro, reduced-motion safe, content drawn on the sheet), `Landing.tsx`, `landing.css` (tokens: scene `#c4c2bd`, page `#e9e6e0`, ink `#141414`, one yellow marker `#FFDE59` for the key numbers).

Status: proposal, nothing here is implemented yet. "Measured" means I pulled it from the live site's HTML/CSS on 2026-12-16. "Proposed" is my recommendation.

## 1. What is wrong with the current GUI (from the screenshot)
- Too many things compete: a full-bleed photo banner, an 8xl all-caps name, a yellow all-caps quote, a floating icon dock, a rolling mascot, a RAM-gauge rail, a Three.js background and glow blobs. There's no single focal point.
- Everything is glass: translucent cards, blur, inset highlights and heavy drop shadows. It reads as heavy, not precise.
- The proof (rank, latency, wins) now sits below the fold, inside a card.
- All-caps display type plus mono labels plus a bold yellow means three loud voices at once.

## 2. Direction (proposed)
**Quiet, content-first, one accent.** The work is the decoration. A recruiter should get who you are, three proofs and the links within one screen, without scrolling or clicking an icon.

- One column, left-aligned, max width ~720px (text) / 1040px (project grid).
- Near-black background, hairline borders, no shadows, no blur except the nav.
- One accent, `#FFDE59` (already your brand). Used for links on hover, one stat, and the focus ring. Nothing else is yellow.
- Mono for labels and numbers, sans for prose. No all-caps prose.
- Keep the terminal as the secret door: a `⌘K` / `Terminal` button, not the main attraction.
- Remove or demote: mascot, RAM rail, glow blobs, dock. Keep the Three.js constellation only if it's dimmed to ~10% opacity and paused on `prefers-reduced-motion`.

## 3. What the reference sites actually do (measured)

| Site | What to copy | Measured detail |
|---|---|---|
| [rauno.me](https://rauno.me) | Pure black, one mono face, tiny type, radix color scales | `--colors-bg:#000` (dark) / `#FFF` (light); `JetBrains Mono` loaded; Radix-style 1–12 scales (`amber`, `blue`, …) in `hsl`; red `#FF484C` |
| [brittanychiang.com](https://brittanychiang.com) | The "dev portfolio" gold standard: sticky left identity, scrolling right content | Inter; `slate-900` bg, `slate-200` headings, `slate-400/500` body, `teal-300` accent; hairline `rgba(148,163,184,0.1)`; section labels `text-xs tracking-widest` uppercase; 14 uses of that hairline |
| [paco.me](https://paco.me) | Single column, staggered entrance, almost no chrome | Entrance via a `--stagger: N` CSS variable per block (`data-animate`), headings/paragraphs as one "basics" text system |
| [linear.app](https://linear.app) | Muted UI chrome, accent only on meaning | Icon grey `#9c9da1` (`--x---icon-default-color`) |

Not extractable (JS-rendered or gated): the Refero style pages and one design brief 404'd, so I have no tokens from them.

Also worth a look (named by other writers, not measured by me): [yagyaraj.online](https://yagyaraj.online) (minimal, all sections no fluff), [preetsuthar.me](https://preetsuthar.me) (projects first), [hey-adi.me](https://www.hey-adi.me) (cursor-triggered animation, the opposite of our direction but good for one tasteful touch), [bruno-simon.com](https://bruno-simon.com) (maximalist interactive, only as a "what not to try without a month").

## 4. Where to browse for more
- [Awwwards portfolio winners](https://www.awwwards.com/websites/winner_category_portfolio/): high end, mostly designers.
- [Land-book](https://land-book.com): filterable by type and colour, good for landing structure.
- [SiteInspire](https://www.siteinspire.com): editorial, type-led, restrained.
- [Minimal Gallery](https://minimal.gallery): how much you can strip away.
- [Recent](https://godly.website) (formerly Godly): motion and scroll ideas.
- [Colorlib developer portfolios](https://colorlib.com/wp/developer-portfolios/) and [webportfolios.dev](https://webportfolios.dev): developer-specific lists.
- Radix Colors (radix-ui.com/colors): the 12-step scale system Rauno uses.

## 5. Tokens (proposed)

```css
:root {
  /* surfaces */
  --bg:        #0a0a0b;
  --surface:   #111113;           /* cards, only when needed */
  --border:    rgba(148,163,184,.12); /* hairline, from Brittany's value */
  /* text */
  --text:      #e6e6e8;           /* headings, key numbers */
  --text-2:    #a1a1aa;           /* body */
  --text-3:    #71717a;           /* meta, labels */
  /* accent */
  --accent:    #FFDE59;
  --accent-dim: rgba(255,222,89,.14);
  /* type */
  --sans: "Geist", ui-sans-serif, system-ui, sans-serif;  /* already loaded */
  --mono: "JetBrains Mono", ui-monospace, monospace;      /* already loaded */
  /* shape */
  --radius: 8px;                  /* one radius, everywhere */
  --space: 8px;                   /* 8px grid: 8 16 24 32 48 64 96 */
}
```

Type scale: name 40–48px / 600 / tracking -0.02em (not 8xl, not all-caps); lede 18px / `--text-2`; body 15–16px / 1.65; labels 11px mono, `tracking-widest`, uppercase, `--text-3`; numbers in mono.

Fonts `Syne` and Material Symbols are loaded but only add weight; drop Syne, and replace Material icons with a few inline SVGs.

## 6. Page structure (proposed)
1. **Nav**: name left, `Work · Writing · Resume · Terminal` right. Sticky, 1px bottom hairline, blur only here.
2. **Hero (above the fold)**: name, one line ("CS undergrad working toward LLM inference and systems engineering"), then a 3-up stat row: `269 / 33,000+`, `310 → 68 ms P95`, `2× hackathon winner`, each with a small evidence link. Buttons: `Resume`, `GitHub`, `Email`.
3. **Work**: 4–5 rows, not cards. Each row: name, one-line result, stack in mono, `↗` link. PIPEPYE first (it's the CUDA proof), then makaar, vaad, RainCast, PEFT-Benchmarking.
4. **Experience and achievements**: a plain dated list (mono dates left, text right).
5. **Writing**: titles and dates only.
6. **Footer**: links, email, "Terminal" hint, "Last updated".
Use your photo small (64–96px circle) or drop it; the current banner is the loudest thing on the page.

## 7. Motion
- Entrance: paco.me's staggered fade-up (`opacity 0→1`, `translateY(6px→0)`, 40ms steps, 300ms ease-out). Once, on load.
- Hover: colour or underline only. No tilt, no glow.
- Respect `prefers-reduced-motion`.

## 8. Rules of thumb
- If an element doesn't carry information or navigation, delete it.
- Max one accent colour use per viewport block.
- A claim without a link is a claim a reviewer will doubt; keep the evidence links visible.
- Test at 375px first.
