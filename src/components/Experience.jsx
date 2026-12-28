import { siTcs } from "simple-icons";
import { BrainCircuit, Database, PanelsTopLeft, Server } from "lucide-react";
import stealth from "../assets/stealth.webp";
import freelancer from "../assets/freelancer.webp";
import Section from "./Section";
import BlurReveal from "./fx/BlurReveal";
import { StatusDot } from "./fx/Primitives";

const current = {
  title: "AI Engineer",
  company: "Tata Consultancy Services",
  date: "Apr 2026 – Present",
  summary:
    "Engineering the AI and backend systems of an EdTech platform for scholarship disbursement, the step where an award becomes money a student can use. My work sits mostly in the AI layer and the services that orchestrate it, built for accuracy, traceability and trust.",
  // the parts of the product, in the order a request passes through them
  layers: [
    { icon: PanelsTopLeft, name: "Interface", body: "Thin, clear screens over the AI and backend." },
    { icon: Server, name: "Backend", body: "APIs and services that run the disbursement flow." },
    { icon: BrainCircuit, name: "AI layer", body: "AI features built for work where mistakes matter." },
    { icon: Database, name: "Data", body: "Records that keep each scholarship traceable." },
  ],
};

const past = [
  {
    logo: stealth,
    logoClass: "scale-[1.45]", // round logo on white: zoom past its corners
    title: "Founding Engineer",
    company: "Stealth Startup",
    date: "May – Dec 2025",
    duration: "8 months",
    summary: "Joined at the founding stage, when there is no playbook and every technical decision shapes the product.",
    points: [
      ["Product", "Took features from rough idea to working software."],
      ["Stack", "Worked across UI, APIs and data instead of owning one slice."],
      ["Pace", "Shipped in small steps and refined from there."],
    ],
  },
  {
    logo: freelancer,
    title: "Freelance Full Stack Engineer",
    company: "Independent",
    date: "Jan – May 2025",
    duration: "5 months",
    summary: "Full stack apps for clients, with one engineer accountable for the whole build.",
    points: [
      ["Scope", "Turned client ideas into a clear, buildable plan."],
      ["Build", "Wrote the frontend, the backend and the database behind them."],
      ["Ship", "Took each app from first commit to deployment."],
    ],
  },
];

const CurrentRole = () => (
  <article className="overflow-hidden rounded-2xl border border-line bg-surface">
    <div className="p-5 sm:p-7">
      <div className="flex items-center gap-3.5">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-bg">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true">
            <path d={siTcs.path} />
          </svg>
        </span>
        <div className="min-w-0 flex-1 text-sm leading-5 sm:flex sm:items-center sm:justify-between sm:gap-4">
          <p className="font-medium">{current.company}</p>
          <p className="mt-0.5 flex items-center gap-2 text-ink-2 sm:mt-0">
            <StatusDot color="bg-ok" /> {current.date}
          </p>
        </div>
      </div>

      <h4 className="mt-6 font-serif text-4xl leading-none tracking-tight sm:text-5xl">{current.title}</h4>
      <p className="mt-4 max-w-[58ch] text-pretty text-[15px] leading-7 text-ink-2">{current.summary}</p>
    </div>

    <div className="border-t border-line bg-sunken p-5 sm:p-7">
      <ol className="relative grid gap-5 sm:grid-cols-4 sm:gap-4">
        {/* rail joining the layers: vertical on phones, horizontal from sm, with a request travelling along it */}
        <li aria-hidden="true" className="absolute top-5 bottom-10 left-[19px] w-px bg-ink-3/40 sm:hidden" />
        <li aria-hidden="true" className="absolute top-[19px] right-[calc(25%-2.5rem)] left-5 hidden h-px overflow-hidden bg-ink-3/40 sm:block">
          <span className="request-pulse block h-px w-full" />
        </li>
        {current.layers.map(({ icon: Icon, name, body }) => (
          <li key={name} className="relative flex gap-4 sm:block">
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface">
              <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div className="sm:mt-3">
              <h5 className="text-sm font-medium">{name}</h5>
              <p className="mt-1 text-pretty text-[13px] leading-5 text-ink-2">{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </article>
);

const PastRole = ({ role }) => (
  <article className="grid gap-4 sm:grid-cols-[8.5rem_1fr]">
    <p className="flex gap-3 text-sm tabular-nums sm:block sm:pt-0.5">
      <span className="font-medium sm:block">{role.date}</span>
      <span className="text-ink-2 sm:mt-1 sm:block">{role.duration}</span>
    </p>
    <div>
      <div className="flex items-center gap-3.5">
        <span className="size-11 shrink-0 overflow-hidden rounded-xl border border-line bg-black">
          <img src={role.logo} alt="" width="44" height="44" loading="lazy" className={`size-full object-cover ${role.logoClass ?? ""}`} />
        </span>
        <div className="min-w-0">
          <h4 className="font-serif text-2xl leading-tight tracking-tight">{role.title}</h4>
          <p className="text-sm text-ink-2">{role.company}</p>
        </div>
      </div>
      <p className="mt-4 text-pretty text-[15px] leading-7 text-ink-2">{role.summary}</p>
      <dl className="mt-4 space-y-2 text-sm leading-6">
        {role.points.map(([name, body]) => (
          <div key={name} className="grid grid-cols-[4.5rem_1fr]">
            <dt className="font-medium">{name}</dt>
            <dd className="text-pretty text-ink-2">{body}</dd>
          </div>
        ))}
      </dl>
    </div>
  </article>
);

const Experience = () => (
  <Section label="Experience" title="Where I've worked">
    <CurrentRole />
    {past.map((role) => (
      <BlurReveal key={role.company} className="border-b border-line py-8 last:border-b-0 last:pb-0">
        <PastRole role={role} />
      </BlurReveal>
    ))}
  </Section>
);

export default Experience;
