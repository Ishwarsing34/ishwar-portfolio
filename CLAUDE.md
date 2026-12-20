# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev`: Vite dev server with HMR
- `npm run build`: production build to `dist/`
- `npm run preview`: serve the production build
- `npm run lint`: ESLint (flat config in `eslint.config.js`)

There is no test suite and no TypeScript. The source is plain JSX.

## Architecture

A single-page personal portfolio built with React 19, Vite 7 and Tailwind CSS v4. Tailwind v4 is loaded through the `@tailwindcss/vite` plugin, so there is no `tailwind.config.js`. Theme tokens (such as `--font-sans: "Outfit"`) and custom keyframes (such as `.ripple-effect`) live in `src/index.css` under `@theme`. Google Fonts are imported at the top of that file.

- **Routing**: `main.jsx` wraps the app in `BrowserRouter`. `App.jsx` renders the global `Navbar` and `ScrollToTop`, then routes `/` → `pages/Home.jsx`, `/projects` → `components/Projects.jsx` and `/about` → `components/About.jsx`. The root wrapper adds `pt-32` to clear the fixed navbar.
- **Home page**: `Home.jsx` stacks the section components in order (Hero, ProofOfWork, Experience, GitHubContributions, Skills, Connect, Footer) inside a `max-w-5xl` container.
- **Project data**: projects are hardcoded in a `projects` array inside `components/ProofOfWork.jsx`, with logos imported from `src/assets/`. That component handles filtering and "load more" (`visibleCount`). The `/projects` route reuses `ProofOfWork`. `components/projecdata.jsx` is an empty stub and does not hold the data.
- **Libraries in use**: `framer-motion` for animation, `lucide-react` for icons, `react-github-calendar` for the contributions graph, and `@emailjs/browser`, which is installed as a dependency.
- The app uses a light theme only (`bg-white text-neutral-900`). There is no dark mode.

## Project skill

`.claude/skills/portfolio-redesign/` holds a project skill for redesigning this portfolio (animations, sounds, dock or command-palette nav, theme transitions). Use it for redesign work.
