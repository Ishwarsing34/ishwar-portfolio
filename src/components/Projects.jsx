import { useEffect } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import BlurReveal from "./fx/BlurReveal";
import Annotation from "./fx/Annotation";
import ProjectShowcase from "./ProjectShowcase";
import TechTag from "./TechTag";
import Footer from "./Footer";
import { playSound } from "./fx/sound";
import { projects, projectId } from "../data/projects";

const TYPE_LABEL = { fullstack: "Full stack", frontend: "Frontend" };

function ProjectSection({ project, index }) {
  return (
    <section
      id={projectId(project)}
      data-project={projectId(project)}
      className="group mx-auto flex min-h-[100svh] max-w-3xl snap-start flex-col justify-center gap-6 px-5 pt-12 pb-28"
    >
      <BlurReveal y={24}>
        <a href={project.Website} target="_blank" rel="noopener noreferrer" onClick={() => playSound("click")} aria-label={`Open ${project.title}`}>
          <ProjectShowcase project={project} className="transition-colors duration-500 group-hover:border-ink-3/60" />
        </a>
      </BlurReveal>

      <BlurReveal stagger={0.07} className="flex flex-col gap-4">
        <BlurReveal.Item className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">
          <span>{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
          <span aria-hidden className="h-px w-6 bg-line" />
          <span>{TYPE_LABEL[project.type]}</span>
        </BlurReveal.Item>

        <BlurReveal.Item className="space-y-2">
          <h2 className="font-serif text-4xl tracking-tight md:text-5xl">{project.title}</h2>
          <div className="h-px w-24 bg-gradient-to-r from-ink to-transparent opacity-30" />
        </BlurReveal.Item>

        <BlurReveal.Item as="p" className="font-mono text-sm leading-relaxed text-ink-2">
          {project.description}
        </BlurReveal.Item>

        <BlurReveal.Item className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <TechTag key={t}>{t}</TechTag>
          ))}
        </BlurReveal.Item>

        <BlurReveal.Item className="flex items-center gap-8 pt-2 text-sm font-medium">
          <a
            href={project.Website}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSound("click")}
            className="group/l inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
          >
            Live preview
            <ArrowUpRight size={15} className="transition-transform group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
          </a>
          <a
            href={project.Git}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSound("click")}
            className="inline-flex items-center gap-1.5 text-ink-2 underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            <Github size={15} /> Source code
          </a>
        </BlurReveal.Item>
      </BlurReveal>
    </section>
  );
}

function Projects() {
  // gentle scroll-snap between project screens, and tell the dock which project is in view
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("snap-projects");

    const sections = [...document.querySelectorAll("[data-project]")];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) window.dispatchEvent(new CustomEvent("project-active", { detail: e.target.dataset.project }));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((s) => obs.observe(s));

    // deep link: /projects#project-corsica
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();

    return () => {
      root.classList.remove("snap-projects");
      obs.disconnect();
      window.dispatchEvent(new CustomEvent("project-active", { detail: null }));
    };
  }, []);

  return (
    <main>
      <header className="relative flex min-h-[100svh] snap-start items-center justify-center px-5">
        <BlurReveal onLoad stagger={0.1} className="max-w-xl pb-16 text-center">
          <BlurReveal.Item as="h1" className="font-serif text-[54px] italic leading-none">
            Projects
          </BlurReveal.Item>
          <BlurReveal.Item as="p" className="mt-5 text-lg font-light text-ink-2 sm:text-xl">
            Building products. Shipping features.{" "}
            <span className="font-medium text-ink">Watching ideas turn into something real.</span>
          </BlurReveal.Item>
        </BlurReveal>

        {/* points at the project tiles in the dock */}
        <Annotation direction="down" className="absolute bottom-20 left-1/2 hidden translate-x-[60%] text-ink sm:flex">
          Jump to any project from the dock
        </Annotation>
      </header>

      {projects.map((p, i) => (
        <ProjectSection key={p.title} project={p} index={i} />
      ))}

      <div className="mx-auto max-w-2xl snap-end px-5">
        <Footer />
      </div>
    </main>
  );
}

export default Projects;
