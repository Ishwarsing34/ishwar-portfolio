import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import BlurReveal from "./fx/BlurReveal";
import BentoGrid from "./BentoGrid";
import Footer from "./Footer";
import { playSound } from "./fx/sound";
import { projects } from "../data/projects";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full stack" },
  { id: "frontend", label: "Frontend" },
];

function Projects() {
  const [filter, setFilter] = useState("all");
  const items = filter === "all" ? projects : projects.filter((p) => p.type === filter);

  // tell the dock which tile is in view; follow /projects#project-x deep links
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) window.dispatchEvent(new CustomEvent("project-active", { detail: e.target.dataset.project }));
        }),
      { rootMargin: "-40% 0px -40% 0px" }
    );
    const t = setTimeout(() => {
      document.querySelectorAll("[data-project]").forEach((el) => obs.observe(el));
      if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: "center" });
    }, 50);
    return () => {
      clearTimeout(t);
      obs.disconnect();
      window.dispatchEvent(new CustomEvent("project-active", { detail: null }));
    };
  }, [filter]);

  // dock tiles call this when the project is hidden by the current filter
  useEffect(() => {
    const show = () => setFilter("all");
    window.addEventListener("projects-show-all", show);
    return () => window.removeEventListener("projects-show-all", show);
  }, []);

  return (
    <main className="mx-auto max-w-5xl px-5">
      <BlurReveal onLoad stagger={0.08} as="header" className="pt-20 pb-8 sm:pt-28">
        <BlurReveal.Item as="h1" className="font-serif text-5xl italic leading-none sm:text-6xl">
          Projects
        </BlurReveal.Item>
        <BlurReveal.Item as="p" className="mt-4 max-w-xl text-lg font-light text-ink-2">
          Building products. Shipping features.{" "}
          <span className="font-medium text-ink">Watching ideas turn into something real.</span>
        </BlurReveal.Item>
        <BlurReveal.Item className="mt-8 flex items-center justify-between gap-4">
          <div role="tablist" className="inline-flex rounded-lg border border-line bg-surface p-1">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              const count = f.id === "all" ? projects.length : projects.filter((p) => p.type === f.id).length;
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    if (!active) playSound("click");
                    setFilter(f.id);
                  }}
                  className={`relative rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${active ? "text-bg" : "text-ink-2 hover:text-ink"}`}
                >
                  {active && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-md bg-ink" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">
                    {f.label} <span className="font-mono text-[11px] opacity-60">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3 sm:block">Hover a tile for details</span>
        </BlurReveal.Item>
      </BlurReveal>

      <BentoGrid items={items} />

      <div className="mx-auto max-w-2xl">
        <Footer />
      </div>
    </main>
  );
}

export default Projects;
