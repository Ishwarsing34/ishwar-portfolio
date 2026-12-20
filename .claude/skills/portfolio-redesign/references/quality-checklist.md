# Quality checklist (run before calling the redesign done)

## Content
- [ ] Every original link, project, job and contact detail is still present and correct.
- [ ] No text or assets copied from the inspiration sites. Testimonials are real quotes the user supplied; images are the user's own or public domain.
- [ ] Unused components, fonts and images removed.

## Motion
- [ ] `<MotionConfig reducedMotion="user">` at the root plus the CSS reduced-motion block.
- [ ] At most one signature text effect per view.
- [ ] Nothing animates `width`, `height`, `top` or `left` in loops; only `transform`, `opacity` and `filter`.
- [ ] No content hidden for more than about 1.2 s on load; the hero is readable instantly when JS is slow (SSR or initial render shows the final text).
- [ ] Reveal animations run once (`viewport={{ once: true }}`).
- [ ] With Lenis: off on touch and reduced motion; inner scroll areas (palette list, terminal, modals) have `data-lenis-prevent`; route changes reset with `lenis.scrollTo(0, { immediate: true })`.
- [ ] Canvas effects (dot matrix) pause when reduced motion is set, cap devicePixelRatio at 2, and stop their rAF loop on unmount.

## Sound
- [ ] Nothing plays before a user gesture.
- [ ] A mute toggle exists, persists, and defaults off on touch and reduced-motion devices.
- [ ] No sound on plain hover. Repeats are throttled.
- [ ] Ambient music (if any) is behind a play button, uses `preload="none"`, loops a licensed or royalty-free file, and has a volume control.

## Interaction and accessibility
- [ ] All dock and icon buttons have `aria-label`; tooltips are not the only label.
- [ ] Visible `:focus-visible` rings (`outline-2 outline-offset-2 outline-ink/40`).
- [ ] The command palette traps focus, closes on Esc, and the arrows plus Enter work.
- [ ] Text contrast ≥ 4.5:1 (muted text on a dark background: no dimmer than `#ffffff94`).
- [ ] Hover-only effects have tap equivalents; magnification is disabled on `(hover: none)`.

## Responsive
- [ ] Check 375 px, 768 px and 1280 px+. The dock fits on mobile (icons only, `gap-1`, size 40 px), with no horizontal scroll.
- [ ] Desktop-OS layout falls back to a scrolling column below `md`.

## Performance
- [ ] Images in WebP/AVIF with explicit width and height; lazy below the fold.
- [ ] Fonts: at most 3 families, `display=swap`, preloaded.
- [ ] Lighthouse ≥ 90 for Performance and Accessibility; CLS < 0.05.
- [ ] `npm run build` and lint pass.

## Visual verification
- [ ] Start the dev server and screenshot every route in light and dark, desktop and mobile.
- [ ] Click every dock and nav item, open the palette, toggle the theme and sound, and submit the contact form in test mode.
