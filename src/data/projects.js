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

/**
 * All projects. `featured: true` puts a project in the main Projects grid;
 * everything else is listed under "Mini / Side projects". Optional: `year`, `shot`.
 */
export const projects = [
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
    Git: "https://github.com/Ishwarsing34/Corsica---Upskill-YourSelf",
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
