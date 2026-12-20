# Sound design

## What the reference sites do
- **mihircodes.in** uses Howler.js with real files: `click.wav` (vol 0.5) on dock clicks, `mouse-click.mp3` ticks during the split-flap letter intro, and `whoosh.mp3` on transitions.
- **ramx.in** synthesizes its sound procedurally in Web Audio (`createBufferSource`, no file fetched) and plays it on the theme toggle.
- **siddz.com** and **chaitanya-bajpai.xyz** are silent. Silence is a valid choice; sound is a flourish, not a requirement.
- **divyanshsharma.com** has no UI sounds, but it has an **opt-in ambient "FM radio"** in the footer. `radio.m4a` is fetched only when the visitor presses play, the speaker shows bouncing equaliser bars, and there is a volume knob. Music becomes a personality detail ("what's on while i build") rather than an interruption.

## Rules
1. **Never autoplay.** Browsers block audio until a user gesture anyway. Create or resume the `AudioContext` on the first `pointerdown` or `keydown`.
2. **Short and quiet.** Clicks last 20–60 ms. Master volume is about 0.3–0.5. The whoosh lasts about 250 ms at a lower volume.
3. **Map sounds to meaning**, not to every hover:
   | Event | Sound |
   |---|---|
   | Dock or nav click, button press | `click` |
   | Theme toggle | `toggle` (two-tone blip; pitch up for dark, down for light) |
   | Route change, window open | `whoosh` |
   | Window close, palette close | `pop` (descending) |
   | Typing in terminal or palette, split-flap letter | `tick` (very quiet, throttled to about 1 per 30 ms) |
   | Copy email to clipboard, form sent | `success` (two rising notes) |
   | Error or invalid command | `error` (low buzz) |
   | Hover | **nothing**, or at most a `tick` on dock magnify at 0.1 volume |
4. **Always ship a mute toggle**, persisted in `localStorage` (`sound:enabled`). Default **on for desktop, off for touch devices**. Show the state with a speaker icon in the dock or nav.
5. **Respect reduced motion**: if `prefers-reduced-motion` is set, default sound to off as well; many users who set it dislike sensory extras.
6. **Throttle** repeated sounds (the same sound no more than once per 40 ms) to avoid machine-gun clicks.
7. **Lightweight:** prefer the built-in synth (0 KB). If using files, keep each under 20 KB (short mono mp3 or ogg), put them in `/public/sounds/`, and preload them once.

## Ambient music (opt-in only)
- Only behind an explicit play button (`RadioPlayer`), with `preload="none"` so nothing downloads until pressed.
- Loop a short, royalty-free or self-made track (≤ 2 MB, `.m4a` or `.mp3`). Never use copyrighted songs without a license.
- Show the state clearly (equaliser bars, pause icon) and keep a volume control. Pause it if the page unloads or another media element starts.
- UI click sounds and ambient music are independent: the sound mute toggle controls UI sounds; the radio has its own play/pause.

## Implementation
`assets/components/sound.js` exports:
```js
initSound()                 // call once at app root; attaches the first-gesture unlock
playSound(name, opts?)      // 'click' | 'tick' | 'toggle' | 'whoosh' | 'pop' | 'success' | 'error'
setSoundEnabled(bool), isSoundEnabled(), subscribeSound(fn)
useSound()                  // React hook -> { enabled, toggle, play }
registerSoundFile(name, url, volume) // optional: override a synth sound with a file
```
Usage:
```jsx
<button onClick={() => { playSound("click"); navigate("/projects"); }}>Projects</button>
```
Files instead of synth (free CC0 sources: kenney.nl "UI Audio" and "Interface Sounds"):
```js
registerSoundFile("click", "/sounds/click.mp3", 0.5);
registerSoundFile("whoosh", "/sounds/whoosh.mp3", 0.35);
```
Howler.js (`npm i howler`) is fine if the project already uses it. The provided module avoids the dependency.
