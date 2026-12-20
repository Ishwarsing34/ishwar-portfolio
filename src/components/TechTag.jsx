/** Small dashed-border tech chip. `onDark` for use over images. */
export default function TechTag({ children, onDark = false }) {
  const tone = onDark
    ? "border-white/40 bg-white/15 text-white backdrop-blur-sm"
    : "border-ink-3/70 bg-ink/[0.08] text-ink";
  return (
    <span className={`inline-flex h-[22px] items-center whitespace-nowrap rounded-md border border-dashed px-2 font-mono text-[11px] font-medium ${tone}`}>
      {children}
    </span>
  );
}
