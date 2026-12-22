import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import TechTag from "./TechTag";
import { playSound } from "./fx/sound";
import { projectId } from "../data/projects";

const TYPE_LABEL = { fullstack: "Full stack", frontend: "Frontend" };
const EASE = [0.22, 1, 0.36, 1];

/** The project's hero screenshot in a minimal browser frame, shown whole (nothing laid over it). */
function Screen({ project }) {
  const host = project.Website?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <a
      href={project.Website}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => playSound("click")}
      aria-label={`Open ${project.title} live site`}
      className="block overflow-hidden rounded-xl border border-line bg-sunken shadow-[0_1px_0_rgba(255,255,255,0.04)_inset,0_12px_30px_-18px_rgba(0,0,0,0.6)]"
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-line bg-surface px-3">
        <span className="size-2 rounded-full bg-ink-3/40" />
        <span className="size-2 rounded-full bg-ink-3/40" />
        <span className="size-2 rounded-full bg-ink-3/40" />
        <span className="ml-2 truncate font-mono text-[10px] text-ink-3">{host}</span>
      </div>
      <div className="aspect-[16/10] overflow-hidden">
        {project.shot ? (
          <img
            src={project.shot}
            alt={`${project.title} landing page`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full place-items-center">
            <img src={project.logo} alt="" className="size-14 object-contain" />
          </div>
        )}
      </div>
    </a>
  );
}

function Card({ project, index, compact }) {
  return (
    <motion.article
      id={projectId(project)}
      data-project={projectId(project)}
      initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: EASE, delay: (index % 2) * 0.06 }}
      className="group flex scroll-mt-24 flex-col"
    >
      <Screen project={project} />

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <img src={project.logo} alt="" className="size-7 shrink-0 rounded-lg object-contain" />
          <h3 className="truncate font-serif text-2xl leading-tight tracking-tight">{project.title}</h3>
        </div>
        <span className="mt-1.5 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-3">
          {String(index + 1).padStart(2, "0")} · {TYPE_LABEL[project.type]}
        </span>
      </div>

      <p className={`mt-2 text-sm leading-6 text-ink-2 ${compact ? "line-clamp-3" : ""}`}>{project.description}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {(compact ? project.tech.slice(0, 5) : project.tech).map((t) => (
          <TechTag key={t}>{t}</TechTag>
        ))}
        {compact && project.tech.length > 5 && <TechTag>+{project.tech.length - 5}</TechTag>}
      </div>

      <div className="mt-4 flex gap-4 text-sm">
        <a
          href={project.Website}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playSound("click")}
          className="inline-flex items-center gap-1 font-medium text-ink underline-offset-4 hover:underline"
        >
          Live preview <ArrowUpRight size={14} />
        </a>
        <a
          href={project.Git}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playSound("click")}
          className="inline-flex items-center gap-1 text-ink-2 underline-offset-4 hover:text-ink hover:underline"
        >
          <Github size={14} /> Source code
        </a>
      </div>
    </motion.article>
  );
}

/** Main projects as cards: hero screenshot on top, details below. Two columns from `sm` up. */
export default function FeaturedProjects({ items, compact = false }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? "gap-x-6 gap-y-10" : "gap-x-8 gap-y-14"}`}>
      {items.map((p, i) => (
        <Card key={p.title} project={p} index={i} compact={compact} />
      ))}
    </div>
  );
}
