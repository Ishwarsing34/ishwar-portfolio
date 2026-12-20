import { Home, Code, User, FileText, Github, Linkedin, Search } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import Dock from "./fx/Dock";
import SoundToggle from "./fx/SoundToggle";
import ThemeToggle from "./fx/ThemeToggle";
import CommandPalette from "./fx/CommandPalette";
import { playSound } from "./fx/sound";
import { LINKS } from "../links";
import { projects } from "../data/projects";


const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const go = (path) => {
    if (path !== pathname) playSound("whoosh");
    navigate(path);
  };

  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 480px)").matches;

  const groups = [
    [
      { id: "home", label: "Home", icon: Home, onClick: () => go("/"), active: pathname === "/" },
      { id: "projects", label: "Projects", icon: Code, onClick: () => go("/projects"), active: pathname === "/projects" },
      { id: "about", label: "About", icon: User, onClick: () => go("/about"), active: pathname === "/about" },
    ],
    [
      { id: "github", label: "GitHub", icon: Github, href: LINKS.github },
      { id: "linkedin", label: "LinkedIn", icon: Linkedin, href: LINKS.linkedin },
      { id: "resume", label: "Resume", icon: FileText, href: LINKS.resume },
    ],
  ].filter((_, i) => !isMobile || i === 0); // links stay reachable via the search palette on phones

  const open = (url) => window.open(url, "_blank", "noopener");
  const items = [
    { id: "p-home", label: "Home", group: "Pages", icon: Home, run: () => go("/") },
    { id: "p-projects", label: "Projects", group: "Pages", icon: Code, run: () => go("/projects") },
    { id: "p-about", label: "About", group: "Pages", icon: User, run: () => go("/about") },
    ...projects.map((p) => ({ id: `pr-${p.title}`, label: p.title, group: "Projects", icon: Code, keywords: p.tech.join(" "), run: () => open(p.Website) })),
    { id: "l-github", label: "GitHub", group: "Links", icon: Github, run: () => open(LINKS.github) },
    { id: "l-linkedin", label: "LinkedIn", group: "Links", icon: Linkedin, run: () => open(LINKS.linkedin) },
    { id: "l-x", label: "X / Twitter", group: "Links", keywords: "twitter dm", run: () => open(LINKS.x) },
    { id: "l-resume", label: "Resume", group: "Links", icon: FileText, run: () => open(LINKS.resume) },
    { id: "a-meet", label: "Book a meet", group: "Actions", keywords: "cal call", run: () => open(LINKS.cal) },
  ];

  return (
    <>
      <Dock
        groups={groups}
        magnify
        extra={
          <div className="flex items-center gap-1 text-white">
            <button
              type="button"
              aria-label="Open command palette"
              onClick={() => { playSound("whoosh"); window.dispatchEvent(new Event("open-command-palette")); }}
              className="grid size-9 place-items-center rounded-lg text-white/70 transition hover:bg-white/5 hover:text-white"
            >
              <Search size={18} />
            </button>
            <SoundToggle />
            <ThemeToggle />
          </div>
        }
      />
      <CommandPalette items={items} />
    </>
  );
};

export default Navbar;
