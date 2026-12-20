import BlurReveal from "./fx/BlurReveal";
import { Label } from "./fx/Primitives";

/** Section shell: mono micro-label + blur reveal. */
export default function Section({ label, title, children, className = "", id }) {
  return (
    <BlurReveal as="section" id={id} className={`py-12 ${className}`}>
      {label && <Label className="mb-2 text-ink-3">{label}</Label>}
      {title && <h3 className="mb-6 text-xl font-semibold tracking-tight">{title}</h3>}
      {children}
    </BlurReveal>
  );
}
