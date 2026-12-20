# Design archetypes

Pick one. Each has a token set, a font pairing, a nav model and a signature moment. Paste the tokens into the global CSS (Tailwind v4 shown).

---

## A. Editorial Dark Card
**Best for:** creative or front-end developers who want drama with a small amount of content.
**Signature:** split-flap hero letters plus a floating dock with click sounds.

```css
@theme {
  --font-sans: "Geist", ui-sans-serif, system-ui;
  --font-mono: "IBM Plex Mono", ui-monospace;
  --font-display: "Abril Fatface", serif;
  --font-serif: "Instrument Serif", serif;
  --color-bg: #0a0a0a;
  --color-card: #111111;
  --color-line: #ffffff14;
  --color-ink: #ededed;
  --color-ink-2: #a1a1a1;
  --color-ink-3: #6b6b6b;
  --color-accent: #c6f432;   /* lime for dates/status; swap to taste */
}
```
- Body: `bg-bg` + `<GridBackground variant="squares" />`; a centered card `max-w-3xl mx-auto border border-line bg-card rounded-xl`.
- Hero: avatar square (bordered) left; mono micro-line "Hi, I'm NAME ● Open to Work"; a giant `font-display uppercase leading-[0.9] text-6xl md:text-7xl` two-word title with `<SplitFlapText>`.
- About as prose with inline `<TechChip>`s.
- Nav: `<Dock>` bottom center; on the projects page add a second group of project tiles plus an `<Annotation>` pointing at it.
- Optionally use `cursor-crosshair` on the desktop canvas.

## B. Minimal Notebook
**Best for:** engineers with lots of content (blog, projects, components) who want calm credibility.
**Signature:** a `Ctrl K` palette, a View-Transition theme toggle with a synth click, and a number ticker plus heatmap.

```css
@theme {
  --font-sans: "Hanken Grotesk", "Geist", ui-sans-serif;
  --font-mono: "Geist Mono", "JetBrains Mono", ui-monospace;
  --radius: 0.45rem;
}
:root { --bg:#f9f9f9; --surface:#ffffff; --sunken:#f1f1f1; --ink:#100f0f; --ink-2:#5e5e5e; --ink-3:#8e8e8e; --line:#e5e5e5; --ok:#16a34a; }
.dark { --bg:#0b0b0b; --surface:#121212; --sunken:#171717; --ink:#f0f0f0; --ink-2:#a3a3a3; --ink-3:#6b6b6b; --line:#262626; --ok:#22c55e; }
```
- Column `max-w-2xl mx-auto px-5`; sections separated by `space-y-16`; headers in `text-lg font-semibold`.
- Top bar: logo, text links, a search pill `[🔍 Ctrl K]`, `<ThemeToggle>`.
- A fixed bottom fade: `pointer-events-none fixed inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--bg)]`.
- Header block: avatar, name, "Role · Tagline · email [copy]", "Last played" line, socials row, a `<ScrambleText>` subtitle.
- Experience rows with a "● Working" pill; project cards in 2 columns with illustrated thumbnails on a grid-paper background.

## C. Desktop OS
**Best for:** systems or back-end engineers, or anyone who wants a playful, explorable portfolio.
**Signature:** a magnifying dock, stacked windows and an interactive terminal.

```css
:root {
  --bg-base:#0b0b0b; --bg-dot:#ffffff0d;
  --text-primary:#ffffffd9; --text-secondary:#ffffff94; --text-muted:#ffffff6b;
  --window-bg:#111; --titlebar-bg:#0e0e0e; --terminal-bg:#0d0d0d;
  --window-border-focused:#ffffff1f; --window-border-unfocused:#ffffff0f;
  --widget-bg:#111; --widget-border:#ffffff14; --dock-bg:#121212eb; --tooltip-bg:#1a1a1a;
  --heat-0:#ffffff0f; --heat-1:#0e4429; --heat-2:#006d32; --heat-3:#26a641; --heat-4:#39d353;
}
```
- `h-dvh overflow-hidden` root; `<GridBackground variant="dots" />`; `<MenuBar>` top; widgets absolutely placed in a CSS grid at left and right; `<MacWindow>` instances in the center; `<Dock magnify>` bottom.
- Each dock item opens a window (About, Work, Projects, Contact, Terminal…). Track an `open[]` list and `focused` id; z-index by focus order.
- Mobile: fall back to a single scrolling column of the window contents with the dock as a bottom bar. Do not try to fake a desktop on a phone.

## E. Warm Editorial Sheet
**Best for:** product or AI engineers who want a warm, human, story-driven page with strong copywriting, and freelancers who want calls booked.
**Signature:** a serif hero sentence with inline image chips, a glowing accent CTA, illustrated project cards, and letters from collaborators.

```css
@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui;
  --font-serif: "Fraunces", "Instrument Serif", serif;   /* light weight (300) for display */
  --font-mono: "DM Mono", "Geist Mono", ui-monospace;
}
:root { --page:#262626; --sheet:#ffffff; --raised:#f6f6f6; --ink:#0f0f0f; --ink-2:#313336; --ink-3:#acacac; --line:#e3e3e3; --accent:#fa6800; }
.dark { --page:#0a0a0a; --sheet:#141414; --raised:#1c1c1c; --ink:#f2f2f2; --ink-2:#b5b5b5; --ink-3:#6b6b6b; --line:#262626; --accent:#ff7a1a; }
```
- Body `bg-[var(--page)]`; the main wrapper is `mx-2 mt-2 rounded-[28px] bg-[var(--sheet)] min-h-dvh overflow-hidden` (the "sheet"), and the content column inside is `max-w-2xl mx-auto px-6`.
- Nav floats at the top of the sheet: a location chip (avatar + city + country code), a centered link pill, a theme button and a solid ink "Call" button.
- Hero: a centered `font-serif font-light text-4xl md:text-5xl leading-[1.15] tracking-tight` sentence with `<HeroChip>` and `<ChipStack>`, then `<GlowButton>`, a "Worked at" logo row, and `<Meteors>` + `<DotMatrix>` behind.
- Intro line with `<ScrollRevealText>`; `<SplitDiptych>` image; `<SmoothScroll>` at the root.
- Section heads: a mono micro-label (`SELECTED`), a serif two-line title ending in "..", and a muted one-sentence philosophy subtitle.
- Footer: `<RadioPlayer>` (optional), the heatmap tinted with the accent, socials, text nav, and `<FooterWordmark>`.
- Sounds: none on clicks by default (this archetype is quiet); the radio is the audio moment. Add `playSound('click')` on the CTA only if the user wants UI sounds.

## D. Hybrid (recommended default for most redesigns)
Notebook layout (B) + bottom `<Dock>` instead of top links + sounds + **one** wow element: a split-flap name, a terminal window opened from the dock, a scramble subtitle, or the inline-chip serif hero from (E). Dark default with a light toggle.

---

## Font sourcing
- Next.js: `next/font/google` (Geist, Inter, JetBrains_Mono, IBM_Plex_Mono, Instrument_Serif, Abril_Fatface, Hanken_Grotesk, Fraunces, DM_Mono), plus `geist/font` for Geist Sans and Mono.
- Vite: `npm i @fontsource-variable/geist @fontsource-variable/geist-mono @fontsource/instrument-serif` (for E: `@fontsource-variable/fraunces @fontsource-variable/inter @fontsource/dm-mono`) and import them in `main.jsx`.
- Remove unused imports. A single Google Fonts URL with 7 families (common in older portfolios) costs about 200–400 KB.
