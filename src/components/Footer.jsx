import useClock from "../hooks/useClock";
import FooterWordmark from "./fx/FooterWordmark";

const Footer = () => {
  const time = useClock();
  return (
    <footer className="mt-16 border-t border-line pt-8 pb-28">
      <p className="font-serif text-xl italic text-ink-2">Always building. Always evolving.</p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">
        <span>Designed &amp; coded by Ishwarsingh · © {new Date().getFullYear()}</span>
        <span className="tabular-nums">India · {time} IST</span>
      </div>
      <FooterWordmark text="Ishwarsingh" className="mt-10 -mb-28" />
    </footer>
  );
};

export default Footer;
