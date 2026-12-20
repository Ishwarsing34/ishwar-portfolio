import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ArrowUpRight, Github } from "lucide-react";
import TechTag from "./TechTag";
import { playSound } from "./fx/sound";
import { projectId } from "../data/projects";

const TYPE_LABEL = { fullstack: "Full stack", frontend: "Frontend" };

function Row({ project, open, onToggle }) {
  const id = projectId(project);
  return (
    <li id={id} data-project={id} className="scroll-mt-28 border-b border-line">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={onToggle}
        className="group flex w-full items-center gap-4 py-3.5 text-left"
      >
        <span className="flex-1 text-[15px] font-medium transition-transform duration-200 group-hover:translate-x-0.5">
          {project.title}
        </span>
        <span className="shrink-0 font-mono text-xs tabular-nums text-ink-3">
          {project.year ?? TYPE_LABEL[project.type]}
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="text-ink-3 group-hover:text-ink">
          <ChevronDown size={16} />
        </motion.span>
      </button>

      {/* height animation via grid rows, no measuring */}
      <div
        id={`${id}-panel`}
        role="region"
        aria-label={project.title}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <div className="space-y-3 pb-4">
            <p className="text-sm leading-6 text-ink-2">{project.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <TechTag key={t}>{t}</TechTag>
              ))}
            </div>
            <div className="flex items-center gap-6 text-sm font-medium">
              <a
                href={project.Website}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                onClick={() => playSound("click")}
                className="group/l inline-flex items-center gap-1 underline-offset-4 hover:underline"
              >
                Live preview
                <ArrowUpRight size={14} className="transition-transform group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
              </a>
              <a
                href={project.Git}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                onClick={() => playSound("click")}
                className="inline-flex items-center gap-1.5 text-ink-2 underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                <Github size={14} /> Source code
              </a>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

/**
 * "Mini / Side projects": a quiet accordion list, one row per project.
 * Opens a row when the dock or palette sends `side-project-open` with its id.
 */
export default function SideProjects({ items, title = "Mini / Side projects" }) {
  // deep link: /projects#project-corsica opens that row
  const [openId, setOpenId] = useState(() => {
    const hash = window.location.hash.slice(1);
    return items.some((p) => projectId(p) === hash) ? hash : null;
  });

  useEffect(() => {
    const onOpen = (e) => setOpenId(e.detail);
    window.addEventListener("side-project-open", onOpen);
    return () => window.removeEventListener("side-project-open", onOpen);
  }, []);

  return (
    <div>
      <h2 className="border-b border-line pb-3 text-xl font-semibold tracking-tight">{title}</h2>
      <ul>
        {items.map((p) => {
          const id = projectId(p);
          const open = openId === id;
          return (
            <Row
              key={id}
              project={p}
              open={open}
              onToggle={() => {
                playSound(open ? "pop" : "tick");
                setOpenId(open ? null : id);
              }}
            />
          );
        })}
      </ul>
    </div>
  );
}
