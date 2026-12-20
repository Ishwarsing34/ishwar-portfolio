/**
 * One image split into two halves with labels; each half is grayscale until hovered,
 * then it regains color and its label lights up (divyanshsharma.com "THINK / SHIP").
 * Pure CSS, works with keyboard focus too.
 *
 * <SplitDiptych src="/scene.jpg" labels={["Think", "Ship"]} />
 */
export default function SplitDiptych({ src, labels = ["Think", "Ship"], aspect = "1.9/1", className = "" }) {
  return (
    <div className={`flex overflow-hidden rounded-lg border border-current/10 ${className}`} style={{ aspectRatio: aspect }}>
      {labels.map((label, i) => (
        <div key={label} tabIndex={0} className="group relative h-full overflow-hidden outline-none" style={{ width: `${100 / labels.length}%` }}>
          <span aria-hidden className="absolute inset-y-0" style={{ width: `${labels.length * 100}%`, left: `-${i * 100}%` }}>
            <img
              src={src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-80 grayscale transition-[filter,opacity,transform] duration-500 group-hover:scale-[1.02] group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:grayscale-0"
            />
          </span>
          <span className="absolute bottom-4 left-4 text-base font-semibold uppercase tracking-[-0.04em] text-white/50 transition-colors duration-300 group-hover:text-white">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
