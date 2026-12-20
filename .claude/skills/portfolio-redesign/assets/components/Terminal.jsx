import { useEffect, useRef, useState } from "react";
import { playSound } from "./sound";

/**
 * Interactive fake terminal. Feed it the user's real data.
 *
 * <Terminal
 *   user="ishwar" host="portfolio"
 *   data={{ about: "…", skills: ["React", …], projects: [{name, desc, url}], contact: {email, github} }}
 *   onOpen={(section) => windows.open(section)}   // `open projects`
 *   onExit={() => windows.close('terminal')}
 * />
 */
export default function Terminal({ user = "guest", host = "portfolio", data = {}, onOpen, onExit, className = "" }) {
  const prompt = `${user}@${host} ~ %`;
  const [lines, setLines] = useState([{ t: "out", v: `Welcome! Type 'help' to see available commands.` }]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [hIdx, setHIdx] = useState(-1);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const files = {
    "about.txt": data.about || "",
    "skills.txt": (data.skills || []).join(", "),
    "contact.txt": Object.entries(data.contact || {}).map(([k, v]) => `${k}: ${v}`).join("\n"),
  };
  const sections = data.sections || ["about", "projects", "experience", "contact"];

  const COMMANDS = {
    help: () =>
      [
        ["help", "Show this help"], ["ls", "List files"], ["cat <file>", "Print file"],
        ["projects", "List projects"], ["open <section>", "Open a window"], ["whoami", "Who am I"],
        ["neofetch", "System info"], ["date", "Current date/time"], ["echo <text>", "Echo text"],
        ["history", "Command history"], ["sudo <cmd>", "Superuser"], ["clear", "Clear (Ctrl+L)"], ["exit", "Close (Ctrl+D)"],
      ].map(([c, d]) => c.padEnd(18) + d).join("\n"),
    ls: () => Object.keys(files).join("   "),
    cat: (a) => (a[0] in files ? files[a[0]] : `cat: ${a[0] || ""}: No such file`),
    whoami: () => data.whoami || user,
    projects: () => (data.projects || []).map((p, i) => `${String(i + 1).padStart(2, "0")}  ${p.name.padEnd(20)} ${p.desc || ""}`).join("\n") || "No projects.",
    open: (a) => {
      if (!sections.includes(a[0])) return `open: unknown section. Try: ${sections.join(", ")}`;
      onOpen?.(a[0]);
      return `Opening ${a[0]}…`;
    },
    neofetch: () =>
      [
        `${user}@${host}`, "-".repeat(user.length + host.length + 1),
        `OS:      Portfolio OS 1.0`, `Shell:   zsh (pretend)`, `Stack:   ${(data.skills || []).slice(0, 5).join(", ")}`,
        `Uptime:  ${Math.floor(performance.now() / 60000)} mins`, `Theme:   ${document.documentElement.classList.contains("light") ? "light" : "dark"}`,
      ].join("\n"),
    date: () => new Date().toString(),
    echo: (a) => a.join(" "),
    history: () => history.map((h, i) => `${String(i + 1).padStart(3)}  ${h}`).join("\n"),
    sudo: () => "Nice try. This incident will be reported. 🙂",
    pwd: () => `/home/${user}`,
  };

  const run = (raw) => {
    const cmd = raw.trim();
    const echo = { t: "in", v: `${prompt} ${cmd}` };
    if (!cmd) return setLines((l) => [...l, echo]);
    setHistory((h) => [...h, cmd]);
    setHIdx(-1);
    const [name, ...args] = cmd.split(/\s+/);
    if (name === "clear") return setLines([]);
    if (name === "exit") { onExit?.(); return; }
    const fn = COMMANDS[name];
    if (fn) playSound("click");
    else playSound("error");
    const out = fn ? fn(args) : `zsh: command not found: ${name}`;
    setLines((l) => [...l, echo, { t: fn ? "out" : "err", v: out }]);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") { run(input); setInput(""); }
    else if (e.key === "ArrowUp") {
      e.preventDefault();
      const i = hIdx < 0 ? history.length - 1 : Math.max(0, hIdx - 1);
      if (history[i] !== undefined) { setHIdx(i); setInput(history[i]); }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = hIdx + 1;
      if (hIdx >= 0 && i < history.length) { setHIdx(i); setInput(history[i]); } else { setHIdx(-1); setInput(""); }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const m = Object.keys(COMMANDS).concat("clear", "exit").find((c) => c.startsWith(input));
      if (m) setInput(m + " ");
    } else if (e.ctrlKey && e.key.toLowerCase() === "l") { e.preventDefault(); setLines([]); }
    else if (e.ctrlKey && e.key.toLowerCase() === "d") { e.preventDefault(); onExit?.(); }
    else if (e.key.length === 1) playSound("tick", { throttle: 30 });
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className={`h-full min-h-64 cursor-text overflow-y-auto bg-[var(--terminal-bg,#0d0d0d)] p-4 font-mono text-[13px] leading-relaxed text-white/80 ${className}`}
    >
      {lines.map((l, i) => (
        <pre key={i} className={`whitespace-pre-wrap ${l.t === "in" ? "text-white" : l.t === "err" ? "text-red-400" : "text-white/70"}`}>{l.v}</pre>
      ))}
      <div className="flex gap-2">
        <span className="shrink-0 text-emerald-400">{prompt}</span>
        <input
          ref={inputRef}
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Terminal input"
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          className="flex-1 bg-transparent caret-white outline-none"
        />
      </div>
      <div ref={endRef} />
    </div>
  );
}
