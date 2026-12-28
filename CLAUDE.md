# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev`: Vite dev server with HMR
- `npm run build`: production build to `dist/`
- `npm run preview`: serve the production build
- `npm run lint`: ESLint (flat config in `eslint.config.js`)

There is no test suite and no TypeScript. The source is plain JSX.

## Architecture

A single-page personal portfolio built with React 19, Vite 7, Tailwind CSS v4 and framer-motion. Tailwind v4 is loaded through the `@tailwindcss/vite` plugin, so there is no `tailwind.config.js`.

- **Theming**: `src/index.css` defines CSS variables (`--bg`, `--surface`, `--sunken`, `--ink`, `--ink-2`, `--ink-3`, `--line`, `--ok`) on `:root` (light) and `.dark`, and maps them into `@theme` as Tailwind colours (`bg-bg`, `text-ink-2`, `border-line` and so on). Use these tokens rather than raw neutral colours so both themes work. `dark:` is a class variant (`@custom-variant dark`). An inline script in `index.html` sets the `dark`/`light` class on `<html>` before React loads, and `fx/ThemeToggle.jsx` toggles it. `hooks/useTheme.js` lets components react to it (the GitHub calendar uses it). Fonts are Geist, Geist Mono and Instrument Serif from `@fontsource`, imported in `main.jsx`.
- **Routing and shell**: `main.jsx` wraps the app in `BrowserRouter` and calls `initSound()`. `App.jsx` renders the grid background, `Navbar`, `ScrollToTop` and routes (`/` → `pages/Home.jsx`, `/projects` → `components/Projects.jsx`, `/about` → `components/About.jsx`) inside an `AnimatePresence` page transition. `Navbar.jsx` is a bottom dock (`fx/Dock`) plus a `Ctrl K` command palette (`fx/CommandPalette`). On screens 480px wide or narrower, the external-links dock group is dropped and those links stay reachable through the palette.
- **Data**: projects live in `src/data/projects.js` (consumed by Home, `/projects`, the dock tiles and the command palette). `featured: true` puts a project in the main section (`mainProjects`: ReviewPilot, Levrix, Boardroom, Lumora); the rest are `sideProjects`. Array order is display order. Each has `title`, `type` (`"fullstack"` or `"frontend"`), `featured`, `description`, `tech`, `logo`, `Git`, `Website` an optional `year` (shown in the side list; rows show no type label) and an optional `shot` (a 1280x800 WebP of the live site's landing page, matching the card's 16:10 frame so nothing is cropped, in `src/assets/shots/`; without one, the card shows the logo). Main-project logos are in `src/assets/logos/`. `projectId()` gives each project's section id, which is also a deep link (`/projects#project-corsica`). Social and booking URLs live in `src/links.js`. Experience roles, skills and About copy are inline in their components.
- **Sections**: Home and About use a `max-w-2xl` column. Section components wrap their content in `components/Section.jsx` (mono micro-label + title + `BlurReveal`). `Experience.jsx` shows the `current` role as a card with a rail of product layers, and `past` roles as dated rows below it.
- **Projects**: two sections. Main projects render in `components/FeaturedProjects.jsx`: two-column cards with the hero screenshot whole in a browser frame (nothing overlaid, so the project's hero stays visible), then logo, title, description, tech tags and links. Home passes `compact` (description clamped, five tags). While `mainProjects` is empty, `/projects` shows a "coming soon" card and Home shows nothing for it. Side projects render in `components/SideProjects.jsx`, an accordion list (name, optional year, chevron; one row open at a time, with description, tags and links), modeled on ramx.in's "Mini / Side projects". A `side-project-open` window event (detail: the `projectId`) opens a row; the dock tiles and command palette use it. `/projects` dispatches `project-active` so `Navbar.jsx` can mark the project in view, and on that page the dock shows tiles for the main projects (all projects if there are none) instead of the external-links group.
- **Motion**: `App.jsx` wraps everything in `<MotionConfig reducedMotion="user">`, and `BlurReveal` and the route transition render in place when reduced motion is on. Keep new animations compatible with that.
- **Effects** (`src/components/fx/`): copied from the portfolio-redesign skill and adapted to `framer-motion`. Hero uses `HeroChips` + `GlowButton` (accent `--accent`, set to the green `--ok`), Home's About summary (`components/AboutIntro.jsx`, right after the hero) is deliberately static, with no fade or scroll reveal, the footer has `FooterWordmark` and `SmoothScroll` (Lenis) runs on every route. The folder also includes `sound.js` (procedural Web Audio; call `playSound("click" | "whoosh" | "pop" | "tick" | ...)` on interactions), `BlurReveal`, `SplitFlapText` and `ScrollRevealText` (both currently unused), `ScrambleText`, `Dock`, `CommandPalette`, `ThemeToggle`, `SoundToggle`, `Primitives` and `Backgrounds`. The dock and palette are always dark-styled, whichever theme is active.
- **Visitor count**: `components/VisitorCount.jsx` (in the hero) shows the shared count from `data/visits.js`, stored by the Abacus counter API. `main.jsx` calls `loadVisits()` so visits landing on any route count. Each browser counts once, localhost only reads, and the pill is hidden if the API fails.
- **Analytics**: `index.html` loads the Lumora tracking script (`data-domain="ishwarsingh-girase.xyz"`). It tracks route changes itself, so no per-page calls are needed.
- **Contact form**: the form in `Connect.jsx` does not send anything yet. `@emailjs/browser` is installed but not wired up.
- **Lint**: `eslint.config.js` ignores `.claude/` and allows the unused-variable pattern `motion`, because core ESLint does not see `<motion.x>` JSX usage.

## Project skill

`.claude/skills/portfolio-redesign/` holds the skill used for this redesign. Its reference docs (archetypes, motion and sound guidelines, quality checklist) apply to further UI work.
