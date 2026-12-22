import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import NumberTicker from "./fx/NumberTicker";
import { loadVisits } from "../data/visits";

/** "1,231 profile visitors" pill. Its height is reserved, so nothing moves when the count arrives. */
export default function VisitorCount({ className = "" }) {
  const [count, setCount] = useState(null);

  useEffect(() => {
    let active = true;
    loadVisits().then((n) => active && setCount(n));
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className={`flex h-8 justify-center ${className}`}>
      {count !== null && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex h-8 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-[13px] text-ink-2"
        >
          <Eye size={14} strokeWidth={1.8} aria-hidden="true" />
          <span>
            <NumberTicker value={count} className="font-medium text-ink" /> profile visitors
          </span>
        </motion.p>
      )}
    </div>
  );
}
