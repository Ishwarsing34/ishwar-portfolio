# Section recipes

Wrap each section in `<BlurReveal>`. Section headers use either `text-lg font-semibold` (notebook) or a mono micro-label: `font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3`.

## Hero / header
```
[avatar 64–96px, rounded-lg, 1px border]  Name (text-2xl/3xl font-semibold)
                                          <ScrambleText> role · tagline </ScrambleText>
                                          ● Open to work   (StatusDot + mono xs)
LOCATION        EMAIL [copy]        TIMEZONE / PRONOUNS      (3-col mono labels + values)
One or two sentence bio with <b>highlighted</b> stack words.
♫ Last played — Track · Artist      (Skeleton while loading)
[x] [gh] [in] [mail]                (icon row, text-ink-3 hover:text-ink)
```
Editorial variant: a giant display-font title with `<SplitFlapText>`, avatar left.
Email copy: `navigator.clipboard.writeText`, play `success`, swap the icon to a check for 1.5 s.

## About with inline tech chips
Prose with `<TechChip icon name/>` inline: "I build with [React] and [Node.js], store data in [Postgres]…". Chips: `inline-flex items-center gap-1 rounded-md border border-line bg-sunken px-1.5 py-0.5 text-xs font-medium align-middle`, with a 12 px icon from simple-icons (`https://cdn.simpleicons.org/<slug>`) or local SVGs.

## Experience timeline
```
● Company  [● Working]                    Jan 2026 – Present
  Role (muted)                            City (Remote)
  01  achievement      (mono numerals, muted)
  02  achievement
  [chip][chip][chip]
```
Vertical line `border-l border-line`; dot `-ml-[5px] size-2 rounded-full bg-ink-3` (accent plus ping for current). Collapse past three with a "Show all" button whose height animates with `layout`.

## Projects
- Grid `sm:grid-cols-2 gap-4`. Card: `rounded-xl border border-line bg-surface overflow-hidden group`.
- Thumbnail `aspect-[16/10]` with `group-hover:scale-[1.03] transition duration-500`. If no screenshot, use a line-art placeholder on a grid-paper background (`<GridBackground variant="paper">`) with the project name in serif.
- Body: name + year (mono xs) on one row, one-line description, tech icons row, links "Live ↗" / "Source ↗" in mono uppercase xs.
- Editorial variant: one project per screen, a big framed screenshot over a blurred copy of itself (`absolute inset-0 scale-110 blur-2xl opacity-60`) plus a noise overlay.
- Desktop-OS variant: a list inside a window with tabs (PERSONAL / CLIENT WORK) and a star count.

## Skills
Icon grid with `<Tooltip>` labels (siddz style), **or** two marquee rows, **or** inline chips in the About section. Never use percentage bars.

## Live widgets (choose 1–3)
- **GitHub heatmap**: `react-github-calendar` (already common) with a custom `theme` (grayscale or green) and `<NumberTicker>` for the total.
- **Now playing**: Spotify via a serverless function (`/api/now-playing` using a refresh token), with a "Last played" fallback and the `eq` bars while playing.
- **Clock / local time**: `Intl.DateTimeFormat(undefined,{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'})`, updated every 30 s.
- **Currently**: BUILDING / READING / LEARNING rows in mono labels.
- **Quote rotator** with a dot pager.

## Contact
Two cards: left "Get in Touch" with list rows (icon, title, subtitle, ↗) for calendar booking, email and socials; right "Send a Message" form (name, email, message) with an EmailJS or Formspree submit that plays `success` and shows a toast. Inputs: `rounded-lg border border-line bg-transparent px-3 py-2 focus:ring-2 ring-ink/10`.

## Footer
A single mono line: `© 2026 Name · Built with React · ⌘K to navigate`, plus a "back to top" button that plays `whoosh` and smooth-scrolls.

## Navigation options
- **Dock** (bottom, floating): Home, Projects, About, Blog | Resume, GitHub, sound toggle, theme toggle. The active item shows its label.
- **Top bar** (notebook): logo · links · `Ctrl K` pill · theme toggle.
- **Command palette** works with either: pages, projects, socials, "Copy email", "Toggle theme", "Toggle sound".
