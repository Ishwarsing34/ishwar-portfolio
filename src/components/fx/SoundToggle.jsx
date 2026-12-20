import { Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useSound } from "./sound";

export default function SoundToggle({ className = "" }) {
  const { enabled, toggle } = useSound();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={enabled ? "Mute sounds" : "Enable sounds"}
      aria-pressed={enabled}
      className={`relative grid size-9 place-items-center rounded-lg text-current/70 hover:text-current hover:bg-white/5 transition ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={enabled ? "on" : "off"}
          initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.6, rotate: 20 }}
          transition={{ duration: 0.15 }}
        >
          {enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
