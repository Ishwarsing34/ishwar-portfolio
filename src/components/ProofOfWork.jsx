import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Globe, Github, ArrowDown, ArrowRight } from "lucide-react";
import ProjectShowcase from "./ProjectShowcase";
import TechTag from "./TechTag";
import Section from "./Section";
import { playSound } from "./fx/sound";
import { projects } from "../data/projects";

const TABS = [
  { id: "fullstack", label: "Full Stack" },
  { id: "frontend", label: "Frontend" },
];

const ProjectCard = ({ project, index }) => (
  <motion.article
    layout
    initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    exit={{ opacity: 0, scale: 0.97, filter: "blur(4px)" }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: (index % 2) * 0.06 }}
    className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-ink-3/50"
  >
    <ProjectShowcase project={project} className="rounded-none border-0 border-b shadow-none" />

    <div className="flex flex-1 flex-col p-5">
      <h4 className="text-lg font-semibold tracking-tight">{project.title}</h4>
      <p className="mt-2 flex-1 text-sm leading-6 text-ink-2">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <TechTag key={t}>{t}</TechTag>
        ))}
      </div>

      <div className="mt-5 flex gap-2">
        <a
          href={project.Website}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playSound("click")}
          className="inline-flex items-center gap-1.5 rounded-md bg-ink px-3 py-1.5 text-xs font-medium text-bg transition hover:opacity-90"
        >
          <Globe size={13} /> Website
        </a>
        <a
          href={project.Git}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playSound("click")}
          className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs font-medium transition hover:bg-sunken"
        >
          <Github size={13} /> Source
        </a>
      </div>
    </div>
  </motion.article>
);

const ProofOfWork = ({ title = "Things I've built", showAllLink = true }) => {
  const [activeTab, setActiveTab] = useState("fullstack");
  const [visibleCount, setVisibleCount] = useState(2);

  const filtered = projects.filter((p) => p.type === activeTab);
  const visible = filtered.slice(0, visibleCount);

  return (
    <Section label="Proof of work" title={title}>
      <div role="tablist" className="mb-6 inline-flex rounded-lg border border-line bg-surface p-1">
        {TABS.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              onClick={() => {
                if (!active) playSound("click");
                setActiveTab(t.id);
                setVisibleCount(2);
              }}
              className={`relative rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${active ? "text-bg" : "text-ink-2 hover:text-ink"}`}
            >
              {active && (
                <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-md bg-ink" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <span className="relative">{t.label}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      {visibleCount < filtered.length && (
          <button
            onClick={() => {
              playSound("pop");
              setVisibleCount((n) => n + 2);
            }}
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2 text-sm font-medium text-ink-2 transition hover:text-ink"
          >
            Load more
            <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" />
          </button>
      )}
        {showAllLink && (
          <Link
            to="/projects"
            onClick={() => playSound("whoosh")}
            className="group inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-ink-2 underline-offset-4 transition hover:text-ink hover:underline"
          >
            View all projects
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </Section>
  );
};

export default ProofOfWork;
