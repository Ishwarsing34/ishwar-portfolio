import Footer from "./Footer";
import Section from "./Section";
import BlurReveal from "./fx/BlurReveal";
import ScrambleText from "./fx/ScrambleText";
import { Label } from "./fx/Primitives";

const focus = [
  { title: "DevOps", body: "Diving deep into infrastructure, automation, and scalable systems." },
  { title: "Web3", body: "Exploring beyond surface-level hype — focusing on real architecture." },
  { title: "SaaS Products", body: "Shipping products that solve real problems." },
  { title: "Community Impact", body: "Building tools that genuinely add value." },
];

const About = () => (
  <main className="mx-auto max-w-2xl px-5">
    <BlurReveal onLoad stagger={0.08} as="header" className="pt-20 pb-6 sm:pt-28">
      <BlurReveal.Item><Label className="text-ink-3">About me</Label></BlurReveal.Item>
      <BlurReveal.Item as="h1" className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
        Ishwarsingh's <span className="font-serif font-normal italic">journey</span>
      </BlurReveal.Item>
      <BlurReveal.Item as="p" className="mt-4 font-mono text-sm text-ink-3">
        <ScrambleText text="Curiosity → Obsession → Discipline" hover />
      </BlurReveal.Item>
    </BlurReveal>

    <Section>
      <div className="space-y-5 text-[15px] leading-7 text-ink-2">
        <p>In my <strong className="font-medium text-ink">second year</strong>, I picked up coding just trying to figure things out.</p>
        <p>I went deep into <strong className="font-medium text-ink">DSA</strong>. Broke problems. Rebuilt logic. Understood systems.</p>
        <p>In my final year, I shifted into <strong className="font-medium text-ink">development</strong>. That's where everything clicked.</p>
        <p>Building products. Shipping features. Watching ideas turn into something real.</p>
        <p className="font-medium text-ink">That feeling? Addictive.</p>
        <p>Since then, it's been about staying dangerously curious. Building fast. Iterating faster. Not chasing hype — chasing depth.</p>
        <p>Right now, I'm focused on leveling up — not just as a developer, but as someone who builds things that actually matter.</p>
      </div>

      <blockquote className="mt-8 border-l-2 border-ink pl-5 font-serif text-2xl italic leading-snug">
        Always hungry. Always shipping.<br />No gatekeeping. No excuses.
      </blockquote>
    </Section>

    <Section label="2026 focus" title="What I'm working toward">
      <BlurReveal stagger className="grid gap-3 sm:grid-cols-2">
        {focus.map((f, i) => (
          <BlurReveal.Item
            key={f.title}
            whileHover={{ y: -3 }}
            className="rounded-xl border border-line bg-surface p-5 transition-colors hover:border-ink-3/60"
          >
            <span className="font-mono text-[11px] text-ink-3">0{i + 1}</span>
            <h4 className="mt-2 font-medium">{f.title}</h4>
            <p className="mt-1 text-sm leading-6 text-ink-2">{f.body}</p>
          </BlurReveal.Item>
        ))}
      </BlurReveal>
      <p className="mt-10 text-ink-2">Still learning. Still experimenting. Still building.</p>
    </Section>

    <Footer />
  </main>
);

export default About;
