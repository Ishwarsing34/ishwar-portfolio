import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { playSound } from "./sound";

/**
 * Retro "FM radio" now-playing widget with an opt-in ambient track (divyanshsharma.com).
 * The audio file is only fetched on the first press of play (preload="none"); it never autoplays.
 * Use a royalty-free or self-made loop (≤ 2 MB, .m4a/.mp3) in /public.
 *
 * <RadioPlayer station="ISHWAR FM" track="Late Night Build" artist="lofi-loop" src="/radio.m4a" />
 */
export default function RadioPlayer({ station = "MY FM", track, artist, src, caption = "what's on while i build" }) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);

  useEffect(() => {
    if (audio.current) audio.current.volume = volume;
  }, [volume]);

  const toggle = async () => {
    playSound("click");
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      try {
        await a.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <figure className="flex flex-col items-center gap-3">
      <figcaption className="font-mono text-[10px] uppercase tracking-[0.2em] text-current/50">Now playing</figcaption>
      <div className="flex w-full max-w-sm items-center gap-3 rounded-2xl bg-[linear-gradient(180deg,#e9e3d6,#d6cfbf)] p-3 shadow-[0_10px_30px_-10px_rgba(0,0,0,.35),inset_0_1px_0_rgba(255,255,255,.6)]">
        {/* speaker grille with equaliser */}
        <div className="relative grid h-20 w-24 shrink-0 place-items-center rounded-lg bg-[#3a352f] [background-image:repeating-linear-gradient(0deg,#0003_0_2px,transparent_2px_4px)]">
          <div className="flex h-8 items-end gap-[3px]">
            {[0, -0.25, -0.5, -0.15, -0.35].map((d, i) => (
              <span
                key={i}
                className="w-[4px] origin-bottom rounded-[1px] bg-[#fa6800]"
                style={{ height: "100%", animation: playing ? `radio-bounce .8s ease-in-out ${d}s infinite` : "none", transform: playing ? undefined : "scaleY(.2)" }}
              />
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="rounded-md bg-[#1d1b18] px-3 py-2 font-mono shadow-inner">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#fa6800]">{station}</p>
            <p className="truncate text-xs text-[#f3efe6]">{track}</p>
            {artist && <p className="truncate text-[10px] uppercase tracking-wider text-white/40">{artist}</p>}
          </div>
          <div className="flex items-center justify-between">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={toggle}
              aria-label={`${playing ? "Pause" : "Play"} ${track || "radio"}`}
              className="grid size-8 place-items-center rounded-full bg-[#f4f0e8] text-[#2a2622] shadow-[0_2px_4px_rgba(0,0,0,.25)]"
            >
              {playing ? <Pause size={14} /> : <Play size={14} className="translate-x-[1px]" />}
            </motion.button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(+e.target.value)}
              aria-label="Volume"
              className="h-1 w-20 accent-[#fa6800]"
            />
          </div>
        </div>
        <audio ref={audio} src={src} preload="none" loop onEnded={() => setPlaying(false)} />
      </div>
      {caption && <p className="font-serif text-sm italic text-current/50">{caption}</p>}
    </figure>
  );
}
/* global CSS: @keyframes radio-bounce{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}} */
