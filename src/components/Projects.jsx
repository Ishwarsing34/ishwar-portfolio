import { useEffect } from "react";
import { Hammer } from "lucide-react";
import BlurReveal from "./fx/BlurReveal";
import FeaturedProjects from "./FeaturedProjects";
import SideProjects from "./SideProjects";
import Footer from "./Footer";
import { mainProjects, sideProjects } from "../data/projects";

/** Placeholder for the main grid until projects are marked `featured: true`. */
function ComingSoon() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line bg-surface/60 px-6 py-14 text-center">
      <span className="grid size-10 place-items-center rounded-xl border border-line bg-sunken text-ink-2">
        <Hammer size={18} />
      </span>
      <p className="font-serif text-2xl italic">Main projects are on the way.</p>
      <p className="max-w-sm text-sm text-ink-2">Currently building them. Until then, here's everything else I've shipped.</p>
    </div>
  );
}

function Projects() {
  // tell the dock which project is in view; deep links like /projects#project-corsica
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
      const hash = window.location.hash.slice(1);
      if (hash) document.getElementById(hash)?.scrollIntoView({ block: "center" });
    }, 50);
    return () => {
      clearTimeout(t);
      obs.disconnect();
      window.dispatchEvent(new CustomEvent("project-active", { detail: null }));
    };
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
      </BlurReveal>

      <BlurReveal>{mainProjects.length ? <FeaturedProjects items={mainProjects} /> : <ComingSoon />}</BlurReveal>

      {sideProjects.length > 0 && (
        <BlurReveal className="mx-auto mt-16 max-w-2xl">
          <SideProjects items={sideProjects} />
        </BlurReveal>
      )}

      <div className="mx-auto max-w-2xl">
        <Footer />
      </div>
    </main>
  );
}


export default Projects;
