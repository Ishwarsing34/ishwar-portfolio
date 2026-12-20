import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Section from "./Section";
import BentoGrid from "./BentoGrid";
import SideProjects from "./SideProjects";
import { playSound } from "./fx/sound";
import { mainProjects, sideProjects } from "../data/projects";

/** Home: featured projects as a bento (once there are any), then the side-project list. */
const ProofOfWork = () => (
  <Section label="Proof of work" title={mainProjects.length ? "Things I've built" : undefined}>
    {mainProjects.length > 0 && (
      <div className="mb-12">
        <BentoGrid items={mainProjects.slice(0, 5)} />
      </div>
    )}
    {sideProjects.length > 0 && <SideProjects items={sideProjects} />}
    <div className="mt-6 flex justify-center">
      <Link
        to="/projects"
        onClick={() => playSound("whoosh")}
        className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2 text-sm font-medium text-ink-2 transition hover:text-ink"
      >
        Projects page
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  </Section>
);

export default ProofOfWork;

