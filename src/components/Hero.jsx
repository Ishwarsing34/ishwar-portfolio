import profile from "../assets/user-image3.jpeg";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import BlurReveal from "./fx/BlurReveal";
import GlowButton from "./fx/GlowButton";
import { HeroChip, ChipStack } from "./fx/HeroChips";
import { StatusDot } from "./fx/Primitives";
import { playSound } from "./fx/sound";
import { LINKS } from "../links";
import { projects } from "../data/projects";

// logos of the first few projects, shown as a fanned stack inside the headline
const shipped = projects.slice(0, 4).map((p) => ({ src: p.logo, alt: p.title }));

const Hero = () => {
  return (
    <BlurReveal onLoad stagger={0.08} as="header" className="pt-20 pb-10 sm:pt-28">
      <BlurReveal.Item className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">
        <span>Full stack developer · 22</span>
        <span aria-hidden>·</span>
        <span className="flex items-center gap-2 text-ok">
          <StatusDot color="bg-ok" /> Open to work
        </span>
      </BlurReveal.Item>

      <BlurReveal.Item
        as="h1"
        className="mt-6 font-serif text-4xl leading-[1.15] tracking-tight sm:text-5xl"
      >
        Hi, I'm Ishwarsing <HeroChip src={profile} alt="Ishwarsing Girase" rot={-6} /> Girase. I break
        things, learn fast, and ship products <ChipStack items={shipped} />{" "}
        <span className="italic text-ink-2">that actually matter.</span>
      </BlurReveal.Item>

      <BlurReveal.Item as="p" className="mt-6 max-w-xl text-[15px] leading-7 text-ink-2">
        Deep into code 🧑‍💻 &amp; caffeine 🍵, anything that pushes the limits. History, coding,
        folk music, exercise and great books shaped me. Still chasing mastery.
      </BlurReveal.Item>

      <BlurReveal.Item className="mt-8 flex flex-wrap items-center gap-3">
        <GlowButton href={LINKS.cal} icon={CalendarDays}>
          Book a meet
        </GlowButton>
        <a
          href={LINKS.x}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playSound("click")}
          className="group inline-flex h-11 items-center gap-1.5 rounded-xl border border-line bg-surface px-5 text-[15px] font-medium transition hover:border-ink-3 active:scale-[0.98]"
        >
          Get in touch
          <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </BlurReveal.Item>
    </BlurReveal>
  );
};

export default Hero;
