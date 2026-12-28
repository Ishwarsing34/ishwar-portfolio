import corsica from "../assets/corsilogo.png";
import Thumgen from "../assets/thumbgenie.svg";
import mernauth from "../assets/mern.auth.svg";
import teamwork from "../assets/projectmanagerlogo.png";
import sticky from "../assets/stickynotelogo.png";
import invoice from "../assets/invoice.png";
import expenspo from "../assets/expensologo.png"
import shorturlogo from "../assets/urlshort.png"

// screenshots of the live sites (projects without one show their logo instead)
import shotCorsica from "../assets/shots/corsica.webp";
import shotInvoice from "../assets/shots/e-invoice.webp";
import shotAuth from "../assets/shots/mern-auth.webp";
import shotShort from "../assets/shots/short-me.webp";
import shotSticky from "../assets/shots/sticky-notes.webp";
import shotReviewPilot from "../assets/shots/reviewpilot.webp";
import shotLevrix from "../assets/shots/levrix.webp";
import shotBoardroom from "../assets/shots/boardroom.webp";
import shotFlamethread from "../assets/shots/flamethread.webp";
import shotLumora from "../assets/shots/lumora.webp";

import logoReviewPilot from "../assets/logos/reviewpilot.svg";
import logoLevrix from "../assets/logos/levrix.svg";
import logoBoardroom from "../assets/logos/boardroom.svg";
import logoFlamethread from "../assets/logos/flamethread.svg";
import logoLumora from "../assets/logos/lumora.svg";

/**
 * All projects. `featured: true` puts a project in the main Projects grid;
 * everything else is listed under "Mini / Side projects". Optional: `year`, `shot`.
 */
export const projects = [
  // ── Main projects ──
  {
    title: "ReviewPilot",
    type: "fullstack",
    featured: true,
    description:
      "An AI code reviewer for GitHub pull requests. It comments on the exact lines that need attention, re-reviews only what changed on each push, and can block a merge on critical issues. BullMQ workers run the reviews with Gemini, Pinecone supplies context from the codebase, and a dashboard streams progress live.",
    tech: ["TypeScript", "Gemini", "Vercel AI SDK", "Pinecone", "BullMQ", "Redis Pub/Sub", "SSE", "Express", "PostgreSQL", "Prisma", "Next.js", "Docker"],
    logo: logoReviewPilot,
    shot: shotReviewPilot,
    Git: "https://github.com/Ishwarsing34/open-review",
    Website: "https://reviewpilot-umber.vercel.app",
  },
  {
    title: "Levrix",
    type: "fullstack",
    featured: true,
    description:
      "A real-time leveraged BTC trading platform. Go long or short with up to 100x leverage, set take-profit and stop-loss, and let the engine auto-liquidate under-margined positions. An API, a trading engine and a price poller talk over Redis Streams, with live prices from Backpack Exchange.",
    tech: ["Next.js", "TypeScript", "Node.js", "Express", "Redis Streams", "PostgreSQL", "Prisma", "WebSockets", "Turborepo", "Docker"],
    logo: logoLevrix,
    shot: shotLevrix,
    Git: "https://github.com/Ishwarsing34/LevRix",
    Website: "https://levrix-one.vercel.app",
  },
  {
    title: "Boardroom",
    type: "fullstack",
    featured: true,
    description:
      "A real-time collaborative whiteboard. Draw together with live cursors, chat in the room, jump on a video call with screen share, and replay any recorded session stroke by stroke. Redis pub/sub lets the WebSocket server scale across instances.",
    tech: ["Next.js", "TypeScript", "Fabric.js", "WebSockets", "Redis Pub/Sub", "WebRTC", "Express", "PostgreSQL", "Prisma", "Three.js", "GSAP"],
    logo: logoBoardroom,
    shot: shotBoardroom,
    Git: "https://github.com/Ishwarsing34/Boardroom",
    Website: "https://boardroom-beta-lemon.vercel.app",
  },
  {
    title: "Flamethread",
    type: "fullstack",
    featured: true,
    description:
      "An AI Reddit profile roaster. Drop a username and it reads the public comment history, spots behaviour patterns and delivers a personalised roast through a chat-style story mode, falling back across AI providers and an archive source when Reddit is unavailable.",
    tech: ["Next.js", "React", "Tailwind CSS", "Hono", "Node.js", "MongoDB", "Gemini", "OpenRouter", "i18next"],
    logo: logoFlamethread,
    shot: shotFlamethread,
    Git: "https://github.com/Ishwarsing34/flamethread",
    Website: "https://flamethread.vercel.app",
  },
  {
    title: "Lumora",
    type: "fullstack",
    featured: true,
    description:
      "Privacy-first, real-time web analytics you fully own. Cookieless visitor counting with a daily-rotating hash, live visitors, goals and custom events, Web Vitals, site-health checks, public share links and a stats API.",
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "NextAuth", "Tailwind CSS", "Recharts", "Playwright", "Docker"],
    logo: logoLumora,
    shot: shotLumora,
    Git: "https://github.com/Ishwarsing34/Lumora",
    Website: "https://lumora-analytics.vercel.app",
  },

  // ── Mini / side projects ──
  {
    title: "Corsica",
    type: "frontend",
    featured: false,
    description:
      "Corsica is a modern EdTech platform where users explore courses, preview lectures, and follow structured learning paths designed to help developers upskill efficiently across tech domains.",
    tech: ["React.js", "Redux", "React Context API", "JavaScript"],
    logo: corsica,
    shot: shotCorsica,
    Git: "https://github.com/Ishwarsing34/Corsica---Upskill-YourSelf",
    Website: "https://corsica-upskill-your-self-xlab.vercel.app",
  },
  {
    title: "ThumbGenie",
    type: "fullstack",
    featured: false,
    description:
      "ThumbGenie is an AI-powered thumbnail generator that helps creators produce optimized thumbnails in multiple aspect ratios, delivering fast, engaging, and visually strong designs instantly.",
    tech: ["React.js", "TypeScript", "MongoDB", "Node.js", "Google Gemini"],
    logo: Thumgen,
    Git: "https://github.com/Ishwarsing34/ThumbGenie",
    Website: "https://thumb-genie-2ief.vercel.app",
  },
  {
    title: "Expenso",
    type: "fullstack",
    featured: false,
    description:
      "Expenso is a full-stack finance management app that enables users to track expenses, monitor income trends, and visualize financial insights through interactive dashboards and reports.",
    tech: ["React", "Nodejs", "MongoDB", "Recharts"],
    logo: expenspo,
    Git: "https://github.com/Ishwarsing34/Expenso-Your-Personal-Expense-Traacker",
    Website: "https://expenso-your-personal-expense-track.vercel.app",
  },
  {
    title: "E-Invoice",
    type: "frontend",
    featured: false,
    description:
      "E-Bill is a modern invoice management system built with React and Redux Toolkit, allowing users to efficiently create, manage, and track invoices with structured state handling.",
    tech: ["React", "Tailwind", "Redux Toolkit"],
    logo: invoice,
    shot: shotInvoice,
    Git: "https://github.com/Ishwarsing34/Invoice-Generator",
    Website: "https://invoice-generator-omega-ashy.vercel.app/",
  },
  {
    title: "Mern Auth",
    type: "fullstack",
    featured: false,
    description:
      "MERN Auth is a production-ready authentication system built using the MERN stack, implementing secure login flows, email verification, password resets, and real-world security practices.",
    tech: ["React", "Nodejs", "Nodemailer", "MongoDB"],
    logo: mernauth,
    shot: shotAuth,
    Git: "https://github.com/Ishwarsing34/Mern-Auth",
    Website: "https://mern-auth-xv8l.vercel.app/",
  },
  {
    title: "TeamWork",
    type: "fullstack",
    featured: false,
    description:
      "TeamWork is a collaborative project management platform enabling teams to manage tasks, organize workspaces, assign responsibilities, and automate notifications for streamlined productivity.",
    tech: ["React", "Nodejs", "Inngest", "Postgres", "Prisma", "Clerk"],
    logo: teamwork,
    Git: "https://github.com/Ishwarsing34/projecto-manager",
    Website: "https://projecto-manager-frontend.vercel.app",
  },
  {
    title: "Sticky-Notes",
    type: "frontend",
    featured: false,
    description:
      "Sticky Notes is a lightweight task management app allowing users to create, manage, and organize notes with smooth UI interactions and animation-driven visual feedback.",
    tech: ["React", "Framer Motion"],
    logo: sticky,
    shot: shotSticky,
    Git: "https://github.com/Ishwarsing34/Sticky-Notes",
    Website: "https://sticky-notes-chi.vercel.app/",
  },
  {
  title: "Short Me",
  type: "fullstack",
  featured: false,
  description:
    "Short Me is a URL shortening application that allows users to convert long URLs into clean, shareable short links and instantly generate QR codes for quick access. It provides fast redirection, smooth UI interactions, and seamless link management.",
  tech: ["React", "Node.js", "Express", "MongoDB", "QR Code Generator"],
  logo: shorturlogo,
    shot: shotShort,
  Git: "https://github.com/Ishwarsing34/SHORTME", 
  Website: "https://shortme-a8oc.vercel.app",
},

];

/** DOM id of a project's section on the /projects page. */
export const projectId = (p) => `project-${p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export const mainProjects = projects.filter((p) => p.featured);
export const sideProjects = projects.filter((p) => !p.featured);
