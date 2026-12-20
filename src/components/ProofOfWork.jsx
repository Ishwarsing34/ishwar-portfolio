import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Section from "./Section";
import BentoGrid from "./BentoGrid";
import { playSound } from "./fx/sound";
import { projects } from "../data/projects";

/** Home page preview: five tiles and a link to the full projects page. */
const ProofOfWork = () => (
  <Section label="Proof of work" title="Things I've built">
    <BentoGrid items={projects.slice(0, 5)} />
    <div className="mt-6 flex justify-center">
      <Link
        to="/projects"
        onClick={() => playSound("whoosh")}
        className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2 text-sm font-medium text-ink-2 transition hover:text-ink"
      >
        View all {projects.length} projects
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  </Section>
);

export default ProofOfWork;
