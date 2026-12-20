# Motion patterns

Global defaults:
```js
export const EASE = [0.22, 1, 0.36, 1];          // "expo-out"-ish, used everywhere
export const SPRING = { type: "spring", stiffness: 300, damping: 30 };
```
Animate only `opacity`, `transform` and `filter`. Wrap the app in `<MotionConfig reducedMotion="user">` so framer-motion honours the OS setting.

| # | Pattern | Seen on | Where to use | Component |
|---|---|---|---|---|
| 1 | **Blur-in reveal**: `opacity 0→1, y 12→0, blur 8px→0`, 500 ms, stagger 60 ms | mihir (load), ramx (`via-blur`) | Every section and paragraph on first view | `BlurReveal` |
| 2 | **Split-flap letters**: each char flips through random chars (top half rotates on X) then lands | mihir hero | One hero word or name, once on load | `SplitFlapText` |
| 3 | **Text scramble / decode**: chars cycle through glyphs `!<>-_\\/[]{}—=+*^?#` and lock left to right | siddz subtitle | Role or subtitle under the name | `ScrambleText` |
| 4 | **Number ticker**: spring from 0 to the value when in view, `toLocaleString()` | siddz contributions | Contributions, years of experience, stars, users | `NumberTicker` |
| 5 | **Heatmap fill**: cells fade in with a diagonal stagger `(col*7+row)*4ms` | siddz, chaitanya | GitHub calendar | wrap cells in `motion.div` |
| 6 | **Skeleton shimmer to content**: `bg-gradient-to-r` moving `background-position` | siddz "last played" | Anything async (Spotify, GitHub) | `Skeleton` in `Primitives` |
| 7 | **Status pulse dot**: `animate-ping` halo behind a solid dot | all | "Open to work", "Working" | `StatusDot` |
| 8 | **Dock magnification**: icon size = f(distance from cursor), spring | chaitanya | Bottom nav | `Dock magnify` |
| 9 | **Dock active label expand**: active item widens to icon + text with `layout` | mihir | Bottom nav | `Dock` |
| 10 | **Shared-layout active pill**: `layoutId="nav-pill"` behind the active link | common | Top or dock nav | `Dock` |
| 11 | **Theme switch as circular reveal**: `document.startViewTransition` + `clip-path: circle()` from the click point | ramx (view-transitions) | Theme toggle | `ThemeToggle` |
| 12 | **Route cross-fade with blur**: `::view-transition-old/new` or `AnimatePresence mode="wait"` with blur | ramx | Page changes | see below |
| 13 | **Window open**: `scale .96→1, opacity 0→1, y 8→0`, 180 ms; close reverses | chaitanya | Modals, windows, palette | `MacWindow`, `CommandPalette` |
| 14 | **Tooltip pop**: `scale .9→1, y 4→0`, 120 ms, above the element | siddz, chaitanya | Icon grids, dock | `Tooltip` |
| 15 | **Marquee rows**: two rows scrolling opposite directions (`scroll-left` / `scroll-right`), pause on hover | mihir keyframes | Tech-stack or testimonials strip | CSS below |
| 16 | **Equaliser bars**: 3–4 bars with `scaleY` keyframes at different delays | chaitanya `eq-bar` | Now-playing widget | CSS below |
| 17 | **Floating blobs**: blurred colored circles drifting slowly (`float` 20 s) | siddz | Hero background, very subtle | `Backgrounds` |
| 18 | **Handwritten annotation**: serif-italic note + SVG arrow, path drawn with `pathLength 0→1` | mihir | Point at the dock or a CTA | `Annotation` |
| 19 | **Card hover**: `y -2`, border brightens, image `scale 1.03` inside `overflow-hidden` | all | Project cards | Tailwind only |
| 20 | **Bottom fade mask** | ramx | Long scroll pages | Tailwind only |
| 21 | **Rotating quote with dot pager**: `AnimatePresence` cross-fade every 6 s | chaitanya | Widget, footer | small custom |

## Snippets

**Route transition (React Router / Vite)**
```jsx
import { AnimatePresence, motion } from "motion/react";
const location = useLocation();
<AnimatePresence mode="wait">
  <motion.main key={location.pathname}
    initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
    <Routes location={location}>…</Routes>
  </motion.main>
</AnimatePresence>
```

**Next.js App Router view transitions**: enable `experimental.viewTransition` (Next 15+), or wrap `router.push` in `document.startViewTransition`. Then:
```css
::view-transition-old(root){animation:.25s ease-in both vt-out}
::view-transition-new(root){animation:.35s ease-out .05s both vt-in}
@keyframes vt-out{to{opacity:0;filter:blur(6px)}}
@keyframes vt-in{from{opacity:0;filter:blur(6px)}}
```

**Marquee**
```css
@keyframes scroll-left{to{transform:translateX(-50%)}}
.marquee{display:flex;width:max-content;animation:scroll-left 30s linear infinite}
.marquee:hover{animation-play-state:paused}
.marquee.reverse{animation-direction:reverse}
/* render children twice for a seamless loop; mask edges: */
.marquee-wrap{mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
```

**Equaliser**
```css
@keyframes eq-bar{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
.eq span{width:3px;height:12px;background:currentColor;transform-origin:bottom;animation:eq-bar .9s ease-in-out infinite}
.eq span:nth-child(2){animation-delay:-.3s}.eq span:nth-child(3){animation-delay:-.6s}
```

**Reduced motion (always include)**
```css
@media (prefers-reduced-motion: reduce){
  *,::before,::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
  ::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}
}
```
