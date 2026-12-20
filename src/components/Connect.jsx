import { CalendarDays, Linkedin, ArrowUpRight } from "lucide-react";
import Section from "./Section";
import { playSound } from "./fx/sound";
import { LINKS } from "../links";

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden {...props}>
    <path d="M18.9 2H22l-7.6 8.7L23 22h-6.8l-5.3-6.9L4.8 22H1.7l8.1-9.3L1 2h7l4.8 6.3L18.9 2Zm-1.2 18h1.9L7.4 3.9H5.4L17.7 20Z" />
  </svg>
);

const channels = [
  { label: "Book a meet", href: LINKS.cal, icon: <CalendarDays size={14} /> },
  { label: "DM on X", href: LINKS.x, icon: <XIcon />, hint: "recommended" },
  { label: "LinkedIn", href: LINKS.linkedin, icon: <Linkedin size={14} /> },
];

const field =
  "w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm outline-none transition placeholder:text-ink-3 focus:border-ink-3 focus:ring-4 focus:ring-ink/5";

const Connect = () => (
  <Section label="Contact" title="Say hello">
    <p className="mb-5 text-[15px] text-ink-2">An X DM is the fastest way to reach me.</p>

    <div className="mb-10 flex flex-wrap gap-2">
      {channels.map((c) => (
        <a
          key={c.label}
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playSound("click")}
          className="group inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-medium transition hover:border-ink-3/60 active:scale-[0.98]"
        >
          {c.icon}
          {c.label}
          {c.hint && <span className="rounded bg-ok/10 px-1.5 py-0.5 font-mono text-[10px] text-ok">{c.hint}</span>}
          <ArrowUpRight size={13} className="text-ink-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      ))}
    </div>

    <p className="mb-4 text-sm text-ink-2">Or drop a message:</p>
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label htmlFor="c-email" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">Your email</label>
        <input id="c-email" type="email" placeholder="johndoe69@xyz.com" className={field} />
      </div>
      <div>
        <label htmlFor="c-msg" className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">Your message</label>
        <textarea id="c-msg" rows="5" placeholder="Type your message here." className={`${field} resize-none`} />
      </div>
      <button
        type="submit"
        onClick={() => playSound("click")}
        className="w-full rounded-lg bg-ink py-3 text-sm font-medium text-bg transition hover:opacity-90 active:scale-[0.99]"
      >
        Send message
      </button>
    </form>
  </Section>
);

export default Connect;
