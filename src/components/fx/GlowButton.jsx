import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { playSound } from "./sound";

/**
 * Accent CTA with a soft colored glow; on hover the label slides up and an icon
 * slides in from below (divyanshsharma.com "Book a short call").
 *
 * <GlowButton href={links.cal} icon={CalendarDays}>Book a short call</GlowButton>
 * Accent via CSS var --accent (default #fa6800).
 */
export default function GlowButton({ children, href, onClick, icon: Icon = CalendarDays, className = "" }) {
  const Comp = href ? motion.a : motion.button;
  return (
    <Comp
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href ? "noreferrer" : undefined}
      onClick={(e) => {
        playSound("click");
        onClick?.(e);
      }}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      animate="rest"
      className={`relative inline-flex h-11 items-center justify-center overflow-hidden rounded-xl px-6 text-[15px] font-medium text-white
        bg-[linear-gradient(180deg,color-mix(in_oklab,var(--accent,#fa6800)_88%,white),var(--accent,#fa6800))]
        shadow-[0_8px_24px_-6px_color-mix(in_oklab,var(--accent,#fa6800)_70%,transparent),inset_0_1px_0_rgba(255,255,255,.35)] ${className}`}
    >
      <motion.span variants={{ rest: { y: 0, opacity: 1 }, hover: { y: "-140%", opacity: 0 } }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </motion.span>
      <motion.span
        aria-hidden
        className="absolute inset-0 grid place-items-center"
        variants={{ rest: { y: "140%", opacity: 0 }, hover: { y: 0, opacity: 1 } }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <Icon size={18} />
      </motion.span>
    </Comp>
  );
}
