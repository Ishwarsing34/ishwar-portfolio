/** Small dashed-border tech chip with a soft inset highlight. */
export default function TechTag({ children }) {
  return (
    <span
      className="inline-flex h-[22px] items-center whitespace-nowrap rounded-md border border-dashed border-ink-3/70 bg-ink/[0.08] px-2 font-mono text-[11px] font-medium text-ink
                 shadow-[inset_0_1px_2px_color-mix(in_oklab,var(--ink)_6%,transparent),inset_0_1px_4px_color-mix(in_oklab,var(--ink)_3%,transparent)]"
    >
      {children}
    </span>
  );
}
