import { AnimatePresence, motion } from "framer-motion";
import { Globe, Github } from "lucide-react";
import TechTag from "./TechTag";
import { playSound } from "./fx/sound";
import { projectId } from "../data/projects";

// Tile sizes on a 6-column grid, by position. 3, 5 and 8 items all fill whole rows.
const SPANS = [
  "md:col-span-4 md:row-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
];

const TYPE_LABEL = { fullstack: "Full stack", frontend: "Frontend" };
const EASE = [0.22, 1, 0.36, 1];

function Visual({ project }) {
  if (project.shot) {
    return (
      <img
        src={project.shot}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-top brightness-90 transition-[transform,filter] duration-700 group-hover:brightness-100 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
      />
    );
  }
  // no screenshot: logo on grid paper
  return (
    <div
      className="absolute inset-0 grid place-items-center bg-sunken"
      style={{
        backgroundImage:
          "linear-gradient(color-mix(in oklab, currentColor 7%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in oklab, currentColor 7%, transparent) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="-mt-10 grid size-16 place-items-center rounded-2xl border border-line bg-white shadow-lg transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-4deg]">
        <img src={project.logo} alt="" className="max-h-[70%] max-w-[70%] object-contain" />
      </div>
    </div>
  );
}

function IconLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      onClick={(e) => {
        e.stopPropagation();
        playSound("click");
      }}
      className="grid size-8 place-items-center rounded-full bg-black/55 text-white ring-1 ring-white/15 backdrop-blur-md transition hover:scale-110 hover:bg-black/75"
    >
      {children}
    </a>
  );
}

function Tile({ project, index }) {
  const featured = index === 0;
  return (
    <motion.article
      layout
      id={projectId(project)}
      data-project={projectId(project)}
      initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.96, filter: "blur(4px)" }}
      transition={{ duration: 0.45, ease: EASE, delay: index * 0.04 }}
      className={`group relative isolate min-h-[300px] scroll-mt-24 md:min-h-0 overflow-hidden rounded-2xl border border-line bg-surface ${SPANS[index % SPANS.length]}`}
    >
      <Visual project={project} />

      {/* legibility gradient */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black from-35% via-black/80 via-60% to-black/0 transition-opacity duration-500" />

      {/* links: always visible so touch users can reach them */}
      <div className="absolute right-3 top-3 z-10 flex gap-1.5">
        <IconLink href={project.Website} label={`${project.title} live site`}>
          <Globe size={14} />
        </IconLink>
        <IconLink href={project.Git} label={`${project.title} source code`}>
          <Github size={14} />
        </IconLink>
      </div>

      {/* text */}
      <a
        href={project.Website}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playSound("click")}
        className="absolute inset-0 flex flex-col justify-end p-5 text-white"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
          {String(index + 1).padStart(2, "0")} · {TYPE_LABEL[project.type]}
        </span>
        <h3 className={`mt-1 font-serif leading-tight tracking-tight ${featured ? "text-4xl md:text-5xl" : "text-2xl"}`}>
          {project.title}
        </h3>

        {/* description: always on the featured tile, revealed on hover elsewhere (always on touch) */}
        <div
          className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
            featured
              ? "mt-2 grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0 group-hover:mt-2 group-hover:grid-rows-[1fr] group-hover:opacity-100 [@media(hover:none)]:mt-2 [@media(hover:none)]:grid-rows-[1fr] [@media(hover:none)]:opacity-100"
          }`}
        >
          <p className={`overflow-hidden text-sm leading-6 text-white/80 ${featured ? "line-clamp-3 max-w-lg md:line-clamp-none" : "line-clamp-2"}`}>
            {project.description}
          </p>
        </div>

        <div className={`mt-3 flex gap-1.5 ${featured ? "flex-wrap" : "flex-nowrap overflow-hidden"}`}>
          {(featured ? project.tech : project.tech.slice(0, 2)).map((t) => (
            <TechTag key={t} onDark>
              {t}
            </TechTag>
          ))}
          {!featured && project.tech.length > 2 && <TechTag onDark>+{project.tech.length - 2}</TechTag>}
        </div>
      </a>
    </motion.article>
  );
}

/** Bento grid of project tiles. Projects with a screenshot are placed first so the big tiles get real images. */
export default function BentoGrid({ items }) {
  const ordered = [...items].sort((a, b) => Number(Boolean(b.shot)) - Number(Boolean(a.shot)));
  return (
    <motion.div layout className="grid grid-cols-1 gap-3 md:auto-rows-[240px] md:grid-cols-6">
      <AnimatePresence mode="popLayout">
        {ordered.map((p, i) => (
          <Tile key={p.title} project={p} index={i} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
