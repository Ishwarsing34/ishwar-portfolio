import profile from "../assets/user-image3.jpeg";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import BlurReveal from "./fx/BlurReveal";
import SplitFlapText from "./fx/SplitFlapText";
import { StatusDot } from "./fx/Primitives";
import { playSound } from "./fx/sound";
import { LINKS } from "../links";

const Hero = () => {
  return (
    <BlurReveal onLoad stagger={0.08} as="header" className="pt-20 pb-10 sm:pt-28">
      <BlurReveal.Item className="flex items-center gap-4">
        <img
          src={profile}
          alt="Ishwarsing Girase"
          className="size-16 rounded-xl border border-line object-cover sm:size-20"
        />
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">
          <p>Full stack developer · 22</p>
          <p className="mt-1.5 flex items-center gap-2 text-ok">
            <StatusDot color="bg-ok" /> Open to work
          </p>
        </div>
      </BlurReveal.Item>

      <BlurReveal.Item as="h1" className="mt-8 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
        <span className="block font-serif text-3xl font-normal italic text-ink-2 sm:text-4xl">Hi, I'm</span>
        <SplitFlapText text="ISHWARSING" className="font-mono" delay={0.4} />{" "}
        <span className="text-ink-2">Girase</span>
      </BlurReveal.Item>

      <BlurReveal.Item as="p" className="mt-6 max-w-xl text-[15px] leading-7 text-ink-2">
        I break things, learn fast, and make shit happen. Deep into code 🧑‍💻 &amp; caffeine 🍵,
        anything that pushes the limits. History, coding, folk music, exercise and great books
        shaped me. Still chasing mastery.
      </BlurReveal.Item>

      <BlurReveal.Item className="mt-8 flex flex-wrap gap-3">
        <a
          href={LINKS.cal}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playSound("click")}
          className="group inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-bg transition hover:opacity-90 active:scale-[0.98]"
        >
          <CalendarDays size={15} /> Book a meet
        </a>
        <a
          href={LINKS.x}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playSound("click")}
          className="group inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-medium transition hover:border-ink-3 active:scale-[0.98]"
        >
          Get in touch
          <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </BlurReveal.Item>
    </BlurReveal>
  );
};

export default Hero;
