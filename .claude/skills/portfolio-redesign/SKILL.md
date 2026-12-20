---
name: portfolio-redesign
description: Redesign any developer portfolio into a polished, crafted, interaction-rich site with micro-animations, UI sound effects, smooth scrolling, a dock or command-palette nav, theme transitions, illustrated project cards and live widgets, drawn from studying top dev portfolios. Use when the user asks to redesign, revamp, restyle, modernize or "make premium" a portfolio or personal site, or asks for portfolio animations, click sounds, a macOS-style dock, a terminal, a desktop-OS portfolio, a serif editorial hero, scroll-linked text, or testimonial letters.
---

# Portfolio Redesign

Turn an existing portfolio into a crafted, memorable one. The patterns come from a hands-on study of five strong developer portfolios (full notes in `references/inspiration-analysis.md`). **Borrow patterns, never content:** never copy another person's name, avatar, copy, project list or exact layout. Every redesign keeps the user's own content.

The default target stack is **React + Vite/Next + Tailwind v4 + framer-motion (`motion`)**. The ready-made components in `assets/components/` assume that stack. For other stacks, port the logic, which is all plain DOM and Web Audio.

## The core philosophy (what all four sites share)

1. **Small canvas, high density.** Content sits in a narrow column (`max-w-2xl` / `max-w-3xl`) or in windowed cards, never in full-bleed marketing sections.
2. **Details over spectacle.** None of the sites uses WebGL or heavy scroll-jacking. The polish comes from micro-interactions: blur-in reveals, letters that flip or scramble, counters that tick, tooltips, a dock, and small looping illustrations. Smooth scrolling (Lenis) is fine; hijacking the scroll is not.
3. **Living signals.** "Open to work" pulsing dot, Spotify "last played", GitHub heatmap, a clock, "currently reading/building". The site feels alive.
4. **Monochrome base + one accent.** Near-black `#0a0a0a`–`#0b0b0b` or off-white `#f9f9f9`, text in alpha steps of white or black, one accent (green status, heatmap green, warm orange `#fa6800`, or none).
5. **Type pairing = personality.** A sans for UI (Geist, Hanken Grotesk, Inter), a mono for labels/metadata (Geist Mono, JetBrains Mono, IBM Plex Mono, DM Mono), and optionally a display serif for the hero (Instrument Serif, Abril Fatface, or light Fraunces for a whole hero sentence).
6. **Copy is design.** The best hero is one specific sentence (who you are, what you build, for whom), and section titles are human ("Here's what I have been engineering..", "People I've actually built with."), not "Projects" and "Testimonials".
7. **Sound is optional, subtle and toggleable.** Short clicks at about 0.3–0.5 volume on nav/dock/toggle clicks, plus a whoosh on transitions. Ambient music only behind an explicit play button. Never autoplay.
8. **Respect `prefers-reduced-motion`.** Kill transforms, view transitions and long animations when it is set.

## Workflow

### Step 1: Audit the current portfolio
Read the project: framework, styling system, routes, components, data files and assets. List what content exists (hero, about, experience, projects, skills, contact, blog) and what is weak: generic layout, no motion, no personality, cramped mobile, poor contrast. Keep all real content and links. The redesign changes presentation, not facts.

### Step 2: Pick a design direction with the user
Present the archetypes from `references/design-archetypes.md` briefly and recommend one based on the user's vibe and content volume:

- **A. Editorial Dark Card**: centered dark card on a grid, display-serif hero, split-flap letters, inline tech chips, floating dock, click sounds.
- **B. Minimal Notebook**: light/dark notebook column, `Ctrl K` palette, view-transition theme toggle, heatmap, number tickers, text scramble.
- **C. Desktop OS**: menubar + draggable widgets + windows with traffic lights + magnifying dock + fake terminal.
- **D. Hybrid**: the notebook layout plus the dock, sounds and one "wow" moment (terminal or split-flap hero).
- **E. Warm Editorial Sheet**: white rounded sheet on a dark page, light-serif hero sentence with inline avatar and logo chips, glowing orange CTA, meteors and dot matrix, scroll-linked intro, illustrated project cards, envelope-letter testimonials, retro radio, giant footer wordmark.

Ask only if the user gave no hint. Otherwise pick and state the choice.

### Step 3: Set design tokens
Define CSS variables in the global stylesheet (Tailwind v4 `@theme` block). Use the token sets in `references/design-archetypes.md`. Load fonts with `next/font` or `@fontsource`, or with a single trimmed Google Fonts import; remove unused font families.

### Step 4: Build the foundations
Copy the needed files from `assets/components/` into the project's `src/components/fx/` (or similar), then wire them in:

| Need | File |
|---|---|
| UI sounds + mute toggle | `sound.js`, `SoundToggle.jsx` |
| Section reveal (blur + rise, staggered) | `BlurReveal.jsx` |
| Hero letters flip in | `SplitFlapText.jsx` |
| Subtitle decodes from random glyphs | `ScrambleText.jsx` |
| Counters (contributions, years, stars) | `NumberTicker.jsx` |
| Bottom nav dock with magnification + tooltips | `Dock.jsx` |
| Theme toggle with circular View Transition reveal | `ThemeToggle.jsx` |
| `Ctrl K` command palette | `CommandPalette.jsx` |
| Grid / dot / dashed-column backgrounds | `Backgrounds.jsx` |
| Handwritten note + arrow pointing at UI | `Annotation.jsx` |
| Status pill, skeleton, tech chip, tooltip | `Primitives.jsx` |
| macOS window + menubar clock (Desktop OS) | `MacWindow.jsx` |
| Interactive fake terminal | `Terminal.jsx` |
| Lenis smooth scroll | `SmoothScroll.jsx` (`npm i lenis`) |
| Words darken as you scroll | `ScrollRevealText.jsx` |
| Avatar and logo chips inside the headline | `HeroChips.jsx` |
| Accent CTA with glow, label to icon on hover | `GlowButton.jsx` |
| Meteor streaks + dot-matrix canvas hero backdrop | `HeroBackdrop.jsx` |
| Image split in two halves, colorizes on hover | `SplitDiptych.jsx` |
| Testimonials as letters from envelopes | `LetterCarousel.jsx` |
| Retro radio with opt-in ambient track | `RadioPlayer.jsx` |
| Giant cropped name in the footer | `FooterWordmark.jsx` |

Append `assets/fx.css` to the global stylesheet. It holds the keyframes (float, shimmer, eq-bar, marquee), the View Transition reset for the theme toggle, the focus ring and the reduced-motion block.

Install only what the chosen components import (`motion` or `framer-motion`, `lucide-react` for icons, and `lenis` for smooth scroll). If the project already uses `framer-motion`, change `from "motion/react"` to `from "framer-motion"`; the APIs used are identical.

### Step 5: Rebuild sections
Follow the section recipes in `references/section-recipes.md` (hero, about with inline tech chips, experience timeline, project cards, skills, live widgets, contact, footer). Apply motion per `references/motion-patterns.md`: one signature moment in the hero, quiet reveals everywhere else.

### Step 6: Add sound
Follow `references/sound-design.md`. Call `initSound()` once. Wire `playSound('click')` to the dock, nav and toggles, `'whoosh'` to route or window transitions, and `'tick'` to the palette and terminal keys. Add the `SoundToggle` to the nav or dock. Use the procedural synth by default (no files needed); swap in `/public/sounds/*.mp3` if the user supplies files. For archetype E, the UI can stay silent and the `RadioPlayer` (with a track the user owns or a royalty-free one) carries the audio.

### Step 7: Polish and verify
Run the checklist in `references/quality-checklist.md`: reduced motion, keyboard focus, mobile layout (the dock becomes a compact bar; hide hover-only effects on touch), Lighthouse, no layout shift, sound off by default on mobile or until first interaction. Start the dev server and check every route in the browser at desktop and mobile widths in both themes.

## Rules of taste
- One signature effect per page. Do not stack scramble, flip and typewriter effects on the same heading.
- Animate `opacity`, `transform` and `filter` only. Durations: micro 120–200 ms, reveals 400–700 ms, stagger 40–80 ms. Use the ease `[0.22, 1, 0.36, 1]` or a spring of about `{ stiffness: 300, damping: 30 }`.
- Hover effects need a touch fallback; magnification and custom cursors are desktop-only.
- Mono uppercase micro-labels with `tracking-[0.2em]` and muted color for section headers and metadata.
- Never block content behind a loader longer than about 1.2 s.
