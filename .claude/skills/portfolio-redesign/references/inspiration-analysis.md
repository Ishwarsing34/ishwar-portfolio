# Inspiration analysis

Studied hands-on on 2026-12-20 in a live browser: computed styles, stylesheets, network requests and hooked audio APIs. All four sites are Next.js on Vercel. Use these notes as **patterns** only; do not reproduce any site's content or exact look.

---

## 1. mihircodes.in: "Editorial Dark Card"

**Layout**
- A fixed full-screen `<main>` with `cursor-crosshair` and a background grid of subtle squares on `#0a0a0a`.
- Content lives in one centered, bordered dark card (`~max-w-3xl`) that scrolls inside.
- The project page uses vertical **dashed column guide lines** on the background (an architectural or blueprint feel).

**Typography**
- Hero: huge uppercase **Abril Fatface** ("CREATIVE / DEVELOPER"), two lines and tight leading.
- Body: **IBM Plex Mono** for everything descriptive. **Instrument Serif** for page titles ("Projects") and handwritten-style notes. Geist and Geist Mono are also loaded.
- Avatar: a pixel or illustrated portrait in a bordered square beside the hero.
- "Hi, I'm Mihir ● Open to Work" micro-line with a green dot.

**Animation**
- Keyframes `flipTop` / `flipBottom`: hero letters are split into single spans and animate like a **split-flap departure board**.
- `wiggle`, `scroll-left` / `scroll-right` (marquee rows), `enter`, `pulse`.
- Page load: the card fades in, then paragraphs **blur in from `filter: blur(8px)` to sharp**, staggered line by line.
- Experience section: a timeline with a pulsing dot, a logo, mono uppercase role, accent-green date range, and numbered bullets `01 / 02 / 03`. It also has a toggle between doc view and map view.

**Inline tech chips**
- The about paragraph is prose with **inline pill badges** (icon + name, dark bg, 1px border) for each technology: "My main tech stack is [Next.js] and [Express.js]…". This is very effective and simple.

**Navigation**
- **Floating bottom dock** (`fixed bottom-5 left-1/2`), rounded, dark, with icon buttons. The active item expands to icon + label ("Home", "Projects").
- On the projects route the dock **grows a second group** with a divider: one app-icon-style tile per project, plus a scroll-to-top arrow. Clicking a tile scrolls to that project.
- A **handwritten annotation** ("Explore selected works. Some are still in progress") in a serif font, with a hand-drawn SVG arrow pointing down at the dock.

**Project detail**
- A large screenshot inside a frame with a blurred, grainy, colorful backdrop. Title in Instrument Serif, mono description, tech chips, "LIVE PREVIEW ↗" mono uppercase link.

**Sound (Howler.js)**
- `/sounds/click.wav` at **volume 0.5**, played on dock clicks.
- `/sounds/mouse-click.mp3`, preloaded and fired several times on load (likely tied to the split-flap letters ticking).
- `/sounds/whoosh.mp3` for transitions.

---

## 2. ramx.in: "Minimal Notebook"

**Layout**
- Light by default (`#f9f9f9` bg, `#100f0f` ink), narrow centered column (~640 px).
- Top bar: pixel-art logo on the left; text nav (Home, Work, Projects, Blog, Resume); a search pill showing `Ctrl K`; a theme toggle.
- A fixed **bottom gradient fade** (`h-[60px] bg-gradient-to-t from-background`) so content softly disappears at the viewport edge.

**Type and tokens**
- **Hanken Grotesk** UI with **Geist Mono** details. A full shadcn token set (`--background`, `--muted-foreground: #737373`, `--border: #e5e5e5`, `--radius: .45rem`).

**Content blocks**
- Header: pixel avatar, name, "Engineer · Polymath · email [copy]" with a copy-to-clipboard icon.
- **Spotify "Last played — track · artist"** line with the Spotify glyph.
- A row of small monochrome social icons.
- Experience: company + "● Working" green pill, role in muted text, right-aligned date and location. A "Show all work experiences" button.
- Projects: 2-column cards; each thumbnail is an **illustrated line-art diagram on a grid paper background** with a serif title. Below it: name, year, description, small tech logos.
- Components: a horizontal carousel of live UI demos (agent "branches", "monitor" log) with prev/next buttons.
- Blog list: title, subtitle, calendar-icon date, "Read more →".
- Extra sections: Development (Gears, Setup, Terminal), Personal (Books, Movies).

**Motion**
- Keyframes: `fade-in-up`, `fade-in-slide`, `via-blur`, accordion, `caret-blink`, sonner toasts.
- **View Transitions API**: `::view-transition-group(*.morph)` with `via-blur` image-pair animation, and `fade-in` / `fade-out` classes. Used for route changes and the theme switch.
- A complete `prefers-reduced-motion` block that zeroes durations and removes transforms.
- Link prefetch on hover (Next RSC).

**Sound**
- The theme toggle plays a sound through **Web Audio `createBufferSource`** with no audio file fetched. The click is **synthesized procedurally** (a short noise or tone burst). Zero asset weight.

**Command palette**
- `Ctrl K` opens a blurred overlay with a search field ("Search blog posts"), a filter dropdown, and `ESC` to close.

---

## 3. siddz.com: "Crafted Minimal"

**Layout**
- White bg, a faint **square grid** background (`fixed inset-0 -z-10`) plus floating blurred blobs (`@keyframes float`: translate 30px/-50px, -20px/20px loop).
- Fixed top nav: Home, About, Components, and a theme toggle (instant switch, no sound).

**Type**
- **Geist Sans** + **JetBrains Mono** (uppercase micro-labels like `LOCATION`, `EMAIL`, `PRONOUNS`, `TECH STACK`, `FEATURED PROJECTS`, `LET'S WORK TOGETHER` with wide tracking). Geist Pixel Square is also loaded.

**Signature details**
- **Text scramble / decode**: the subtitle ("Software Tinkerer") resolves from random glyphs on load.
- **Number ticker**: "0 CONTRIBUTIONS" counts up to "11,408 CONTRIBUTIONS · 2025–26".
- **GitHub heatmap** in grayscale with a LESS ▢▢▢▢ MORE legend. The cells fill in on load.
- A skeleton shimmer bar while the Spotify "Last played" loads, then the real text.
- A 3-column info row (icon + value) under the name.
- Tech-stack icon grid with **hover tooltips** (small dark pill above the icon).
- Project cards: big screenshot top, title + globe link, description, tech icons, soft border and rounded-xl.
- Experience: a vertical line timeline with dots, role · company, right-aligned dates, bullet list, tech icons.
- Contact: a two-card split. Left: "Get in Touch" list rows (schedule a call ↗, email ↗). Right: "Send a Message" form.
- `animate-in` (0.2 s ease-out fade + translateY) from tailwindcss-animate on dropdowns and popovers.

**Sound**: none.

---

## 4. chaitanya-bajpai.xyz: "Desktop OS"

**Concept**: the whole portfolio is a **fake desktop**. No page scroll (height = viewport).

**Chrome**
- A **menubar** (fixed top, h-7): monogram "CB | <current window title>" on the left; on the right a GitHub contributions count, the date, and a **live clock** (mono bold).
- Desktop background: `#0b0b0b` with a dot grid (`--bg-dot: #ffffff0d`).
- **Widgets** (cards with a small drag-handle bar on top): rotating quote with dot pager, "Open to work" list (BUILDING / READING / WRITING), links "worth reading", calendar of the current month with today highlighted, GitHub heatmap (green), and now-playing / "not playing" with `eq-bar` equaliser animation.
- **Windows**: centered card with traffic-light dots (red active, grey otherwise), centered uppercase mono title, and scrollable content. Several can be open and they stack; the focused one has a brighter border (`--window-border-focused: #ffffff1f` vs `#ffffff0f`).
- **Dock**: bottom center, icon tiles (About, Work, Projects, Reading, Notes, Contact, Resume, Terminal, Hardware, Writing | GitHub, X). **Magnifies on hover** (the hovered tile scales up, neighbours slightly). A tooltip label pill sits above it, and a dot under open apps.

**Terminal app**
- A fully interactive shell: prompt `user@portfolio ~ %` and the commands `help, ls, cat, cd, pwd, date, echo, open <section>` (opens a window), `neofetch, ping, man, history, env, which, curl, sudo, clear (Ctrl+L), exit (Ctrl+D)`.

**Tokens**: a semantic set of `--text-primary #ffffffd9`, `--text-secondary #ffffff94`, `--text-muted #ffffff6b`, `--widget-bg #111`, `--widget-border #ffffff14`, `--dock-bg #121212eb`, `--tooltip-bg #1a1a1a`.

**Sound**: none observed.

---

## Cross-site summary

| Pattern | mihir | ramx | siddz | chaitanya |
|---|---|---|---|---|
| Dark default | ✔ | light | light | ✔ |
| Mono micro-labels | ✔ | ✔ | ✔ | ✔ |
| Status dot "open to work / working" | ✔ | ✔ | – | ✔ |
| Spotify / now playing | – | ✔ | ✔ | ✔ |
| GitHub heatmap / count | – | – | ✔ | ✔ |
| Bottom dock | ✔ | – | – | ✔ |
| Cmd/Ctrl K | – | ✔ | – | – |
| Grid / dot bg | ✔ | ✔ (cards) | ✔ | ✔ |
| Text effect on hero | split-flap | – | scramble | – |
| Number ticker | – | – | ✔ | – |
| View transitions | – | ✔ | – | – |
| UI sounds | Howler files | WebAudio synth | – | – |
| Tooltips | – | – | ✔ | ✔ |
| Draggable / windowed UI | – | – | – | ✔ |
