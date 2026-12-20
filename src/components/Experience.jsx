import stealth from "../assets/stealth.webp";
import freelancer from "../assets/freelancer.webp";
import Section from "./Section";
import BlurReveal from "./fx/BlurReveal";

const roles = [
  { logo: stealth, title: "Full Stack Developer", subtitle: "Stealth Startup", date: "June 2025 – December 2025" },
  { logo: freelancer, title: "Freelance", subtitle: "Building full stack apps" },
];

const Experience = () => (
  <Section label="Experience" title="Where I've worked">
    <BlurReveal stagger as="ul" className="relative space-y-1 before:absolute before:top-4 before:bottom-4 before:left-[23px] before:w-px before:bg-line">
      {roles.map((r) => (
        <BlurReveal.Item
          as="li"
          key={r.title}
          className="group relative flex flex-col gap-2 rounded-xl p-2 transition-colors hover:bg-sunken sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="relative size-8 shrink-0 overflow-hidden rounded-full border border-line bg-black ml-2 ring-4 ring-bg group-hover:ring-sunken transition">
              <img src={r.logo} alt="" className="size-full object-cover" />
            </div>
            <div>
              <h4 className="text-[15px] font-medium">{r.title}</h4>
              <p className="text-sm text-ink-2">{r.subtitle}</p>
            </div>
          </div>
          {r.date && <p className="pl-14 font-mono text-xs text-ink-3 sm:pl-0">{r.date}</p>}
        </BlurReveal.Item>
      ))}
    </BlurReveal>
  </Section>
);

export default Experience;
