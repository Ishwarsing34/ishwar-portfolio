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
- **Data**: projects live in `src/data/projects.js` (consumed by `ProofOfWork.jsx` and the command palette). Each has `title`, `type` (`"fullstack"` or `"frontend"`, which drives the tabs), `description`, `tech`, `logo`, `Git` and `Website`. Social and booking URLs live in `src/links.js`. Experience roles, skills and About copy are inline in their components.
- **Sections**: pages use a `max-w-2xl` column. Section components wrap their content in `components/Section.jsx` (mono micro-label + title + `BlurReveal`). `ProofOfWork` is reused on `/projects` with a different title.
- **Effects** (`src/components/fx/`): copied from the portfolio-redesign skill and adapted to `framer-motion`. They include `sound.js` (procedural Web Audio; call `playSound("click" | "whoosh" | "pop" | "tick" | ...)` on interactions), `BlurReveal`, `SplitFlapText` (hero name), `ScrambleText`, `Dock`, `CommandPalette`, `ThemeToggle`, `SoundToggle`, `Primitives` and `Backgrounds`. The dock and palette are always dark-styled, whichever theme is active.
- **Contact form**: the form in `Connect.jsx` does not send anything yet. `@emailjs/browser` is installed but not wired up.
- **Lint**: `eslint.config.js` ignores `.claude/` and allows the unused-variable pattern `motion`, because core ESLint does not see `<motion.x>` JSX usage.

## Project skill

`.claude/skills/portfolio-redesign/` holds the skill used for this redesign. Its reference docs (archetypes, motion and sound guidelines, quality checklist) apply to further UI work.
