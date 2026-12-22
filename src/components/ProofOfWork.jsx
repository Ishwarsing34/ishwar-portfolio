import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Section from "./Section";
import FeaturedProjects from "./FeaturedProjects";
import SideProjects from "./SideProjects";
import { playSound } from "./fx/sound";
import { mainProjects, sideProjects } from "../data/projects";

/** Home: main projects as cards (once there are any), then the side-project list. */
const ProofOfWork = () => (
  <Section label="Proof of work" title={mainProjects.length ? "Things I've built" : undefined}>
    {mainProjects.length > 0 && (
      <div className="mb-12">
        <FeaturedProjects items={mainProjects} compact />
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

