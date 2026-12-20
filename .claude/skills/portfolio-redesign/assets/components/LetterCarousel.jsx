import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { playSound } from "./sound";

/**
 * Testimonials as letters pulled from an envelope, with a postmark stamp, typewriter
 * font and a thumbnail strip (divyanshsharma.com "In their words").
 * Only use real testimonials the user provides.
 *
 * letters: [{ quote, name, role, avatar, meta: "6 months · time together", tint: "#e8dccb" }]
 */
export default function LetterCarousel({ letters, to = "You" }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (n) => {
    const next = (n + letters.length) % letters.length;
    setDir(next > i ? 1 : -1);
    setI(next);
    playSound("whoosh");
  };
  const l = letters[i];

  return (
    <div className="space-y-4">
      <div
        className="relative mx-auto aspect-[1.35/1] w-full max-w-xl overflow-hidden rounded-xl"
        style={{ background: l.tint || "#e3d6c3" }}
      >
        {/* envelope flap */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-1/2 [clip-path:polygon(0_0,100%_0,50%_100%)] bg-black/[0.07]" />
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.article
            key={i}
            custom={dir}
            initial={{ y: 60, opacity: 0, rotate: dir * 2 }}
            animate={{ y: 0, opacity: 1, rotate: -1.2 }}
            exit={{ y: -30, opacity: 0, rotate: -dir * 2 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="absolute inset-x-[6%] top-[18%] bottom-[20%] flex flex-col rounded-md bg-[#fbf8f1] p-5 font-mono text-[#2a2622] shadow-[0_12px_30px_-12px_rgba(0,0,0,.35)]
                       [background-image:repeating-linear-gradient(180deg,transparent_0_27px,#0000000d_27px_28px)]"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/50">{l.meta}</p>
            <blockquote className="mt-2 line-clamp-4 flex-1 text-sm leading-7">{l.quote}</blockquote>
            <footer className="flex items-center gap-3">
              {l.avatar && <img src={l.avatar} alt="" className="size-9 rounded object-cover" />}
              <div>
                <p className="text-sm font-bold">{l.name}</p>
                <p className="font-sans text-xs text-black/60">{l.role}</p>
              </div>
            </footer>
          </motion.article>
        </AnimatePresence>
        <p className="absolute bottom-[6%] left-[6%] font-mono text-[10px] uppercase tracking-[0.2em] text-black/50">To: {to}</p>
        <div aria-hidden className="absolute bottom-[4%] right-[6%] grid size-16 rotate-[-12deg] place-items-center rounded-full border-2 border-black/30 text-center font-mono text-[7px] uppercase leading-tight text-black/40">
          {l.role?.split(" ").slice(-2).join(" ")}
        </div>
      </div>

      <div className="flex items-center justify-center gap-2">
        <button type="button" aria-label="Previous letter" onClick={() => go(i - 1)} className="grid size-8 place-items-center rounded-full border border-current/15">
          <ChevronLeft size={16} />
        </button>
        <div className="flex gap-2 overflow-x-auto px-1 py-1" data-lenis-prevent>
          {letters.map((x, n) => (
            <button
              key={n}
              type="button"
              aria-label={`Letter from ${x.name}`}
              aria-current={n === i}
              onClick={() => go(n)}
              className={`relative h-10 w-14 shrink-0 rounded-md transition ${n === i ? "ring-2 ring-current" : "opacity-60 hover:opacity-100"}`}
              style={{ background: x.tint || "#e3d6c3" }}
            >
              {x.avatar && <img src={x.avatar} alt="" className="absolute bottom-1 right-1 size-4 rounded-sm object-cover" />}
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next letter" onClick={() => go(i + 1)} className="grid size-8 place-items-center rounded-full border border-current/15">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
