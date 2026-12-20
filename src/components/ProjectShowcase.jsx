/**
 * 16:9 project visual: the live-site screenshot when there is one, otherwise the
 * logo on grid paper. A faint scanline overlay gives both the same screen-like finish.
 */
export default function ProjectShowcase({ project, className = "" }) {
  return (
    <div className={`relative aspect-video overflow-hidden rounded-md border border-line bg-sunken shadow-2xl shadow-black/20 ${className}`}>
      {project.shot ? (
        <img
          src={project.shot}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="grid h-full w-full place-items-center"
          style={{
            backgroundImage:
              "linear-gradient(color-mix(in oklab, currentColor 6%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in oklab, currentColor 6%, transparent) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          <div className="flex flex-col items-center gap-3 transition-transform duration-500 group-hover:-translate-y-1">
            <div className="grid size-20 place-items-center rounded-2xl border border-line bg-white shadow-lg">
              <img src={project.logo} alt="" className="max-h-[70%] max-w-[70%] object-contain" />
            </div>
            <span className="font-serif text-2xl italic text-ink-2">{project.title}</span>
          </div>
        </div>
      )}
      {/* scanlines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(18,16,16,0) 50%, rgba(0,0,0,0.1) 50%), linear-gradient(90deg, rgba(255,0,0,0.02), rgba(0,255,0,0.01), rgba(0,0,255,0.02))",
          backgroundSize: "100% 2px, 3px 100%",
        }}
      />
    </div>
  );
}
