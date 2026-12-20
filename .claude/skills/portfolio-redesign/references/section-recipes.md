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
Warm sheet variant (E): one centered serif sentence that tells who you are, what you build and for whom, with `<HeroChip>` (avatar) and `<ChipStack>` (company or project logos) inline, then `<GlowButton>` ("Book a short call"), then a "Worked at" row of 28 px square logos with tooltips. `<Meteors/>` and `<DotMatrix/>` sit behind.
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

## Philosophy / intro line
One sentence rendered with `<ScrollRevealText>` (optionally with tiny inline icons), followed by a `<SplitDiptych>` image ("Think / Ship", "Design / Code", "Learn / Build"). Use an image the user owns or a public-domain artwork.

## Testimonials
Only real quotes the user supplies. Use `<LetterCarousel>` (envelope letters) for a warm tone, or simple quote cards with avatar, name and role for a minimal tone. Title it "People I've actually built with." style: specific and human, never "Testimonials".

## Writing / blog teaser
Either the notebook list (title, subtitle, date, "Read more →") or a **book cover** card: dark cover, "VOL. 01 · WRITING", serif title, a tiny dotted chart, "N BLOGS"; clicking flips it open (book page-flip snippet in motion-patterns).

## Skills
Icon grid with `<Tooltip>` labels (siddz style), **or** two marquee rows of logo cards (icon tile + name + "Web apps"-style subtitle, divyansh style), **or** inline chips in the About section. Never use percentage bars.

## Live widgets (choose 1–3)
- **GitHub heatmap**: `react-github-calendar` (already common) with a custom `theme` (grayscale or green) and `<NumberTicker>` for the total.
- **Now playing**: Spotify via a serverless function (`/api/now-playing` using a refresh token), with a "Last played" fallback and the `eq` bars while playing.
- **Clock / local time**: `Intl.DateTimeFormat(undefined,{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'})`, updated every 30 s.
- **Currently**: BUILDING / READING / LEARNING rows in mono labels.
- **Quote rotator** with a dot pager.
- **Radio** (`<RadioPlayer>`): an opt-in ambient track with a retro body, for the footer.

## Contact
Warm variant: a single soft card with illustrated avatars peeking over its top edge (they slide up on reveal), one serif sentence about what you love talking about, and an accent `<GlowButton>` to book or chat.

Two cards: left "Get in Touch" with list rows (icon, title, subtitle, ↗) for calendar booking, email and socials; right "Send a Message" form (name, email, message) with an EmailJS or Formspree submit that plays `success` and shows a toast. Inputs: `rounded-lg border border-line bg-transparent px-3 py-2 focus:ring-2 ring-ink/10`.

## Footer
A single mono line: `© 2026 Name · Built with React · ⌘K to navigate`, plus a "back to top" button that plays `whoosh` and smooth-scrolls. Warm variant: radio → heatmap → socials row → text nav → `<FooterWordmark>` cropped at the bottom edge.

## Navigation options
- **Dock** (bottom, floating): Home, Projects, About, Blog | Resume, GitHub, sound toggle, theme toggle. The active item shows its label.
- **Top bar** (notebook): logo · links · `Ctrl K` pill · theme toggle.
- **Floating chips** (warm sheet): location chip (avatar + city) · centered link pill · theme button · solid "Call" button.
- **Command palette** works with either: pages, projects, socials, "Copy email", "Toggle theme", "Toggle sound".
