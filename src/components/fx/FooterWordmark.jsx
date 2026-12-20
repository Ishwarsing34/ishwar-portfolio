import { motion } from "framer-motion";

/**
 * Oversized name wordmark at the very bottom of the page, cropped by the edge,
 * in a faint serif (divyanshsharma.com footer). Rises in when reached.
 *
 * <FooterWordmark text="Ishwar Girase" />
 */
export default function FooterWordmark({ text, className = "" }) {
  return (
    <div aria-hidden className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <motion.p
        initial={{ y: "40%", opacity: 0 }}
        whileInView={{ y: "18%", opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="whitespace-nowrap text-center font-serif leading-none tracking-tight text-current/[0.08]"
        style={{ fontSize: "clamp(3.5rem, 14vw, 11rem)" }}
      >
        {text}
      </motion.p>
    </div>
  );
}
