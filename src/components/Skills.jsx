import { siApachekafka, siNginx, siNvidia, siC, siClaude, siCplusplus, siCursor, siDocker, siExpress, siFastapi, siFigma, siFramer, siGooglegemini, siHuggingface, siJavascript, siKubernetes, siLangchain, siLanggraph, siModelcontextprotocol, siMongodb, siMysql, siN8n, siNextdotjs, siNodedotjs, siPostgresql, siPrisma, siPython, siRabbitmq, siReact, siRedis, siRedux, siSocketdotio, siSupabase, siTailwindcss, siTurborepo, siTypescript, siVercel, siVitest } from "simple-icons";
import { Activity, Gauge, Network, Shield, ShieldAlert, Sparkles, Workflow, Cloud, Database, ListOrdered } from "lucide-react";
import Section from "./Section";
import BlurReveal from "./fx/BlurReveal";

// Logo source per skill: a simple-icons key (siReact) or a lucide fallback for tools with no brand mark there.
const S = (name, icon) => ({ name, icon });

// Grouped from the tech used across github.com/Ishwarsing34 repos, plus earlier self-listed skills.
const groups = [
  {
    label: "Languages",
    items: [S("TypeScript", siTypescript), S("JavaScript", siJavascript), S("Python", siPython), S("C++", siCplusplus), S("C", siC), S("SQL", Database)],
  },
  {
    label: "AI / LLM",
    items: [
      S("LangChain", siLangchain), S("LangGraph", siLanggraph), S("RAG", Sparkles), S("Multi-agent systems", Workflow), S("n8n", siN8n),
      S("MCP", siModelcontextprotocol), S("Vercel AI SDK", siVercel), S("OpenAI API", Sparkles), S("Gemini", siGooglegemini),
      S("Hugging Face", siHuggingface), S("Pinecone", Database), S("FAISS", Database), S("LangSmith", Workflow), S("Langfuse", Activity), S("Ragas", Gauge),
      S("LLM gateway", Network),
    ],
  },
  { label: "AI safety", items: [S("NeMo Guardrails", siNvidia), S("Guardrails", Shield), S("PyRIT", ShieldAlert)] },
  {
    label: "Frontend",
    items: [S("React", siReact), S("Next.js", siNextdotjs), S("Redux", siRedux), S("Tailwind CSS", siTailwindcss), S("Framer Motion", siFramer), S("React Native", siReact), S("Figma", siFigma)],
  },
  {
    label: "Backend",
    items: [S("Node.js", siNodedotjs), S("Express", siExpress), S("FastAPI", siFastapi), S("WebSockets", siSocketdotio), S("Redis Pub/Sub", siRedis), S("Kafka", siApachekafka), S("RabbitMQ", siRabbitmq), S("BullMQ", ListOrdered)],
  },
  {
    label: "Data & infra",
    items: [
      S("PostgreSQL", siPostgresql), S("Prisma", siPrisma), S("MongoDB", siMongodb), S("Redis", siRedis), S("MySQL", siMysql),
      S("Supabase", siSupabase), S("Docker", siDocker), S("Kubernetes", siKubernetes), S("Nginx", siNginx), S("Turborepo", siTurborepo),
      S("AWS", Cloud), S("Vercel", siVercel), S("Vitest", siVitest),
    ],
  },
  { label: "AI dev tools", items: [S("Claude Code", siClaude), S("Cursor", siCursor)] },
];

const Logo = ({ icon }) => {
  if (icon?.path) {
    return (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
        <path d={icon.path} />
      </svg>
    );
  }
  const Icon = icon;
  return <Icon size={14} strokeWidth={1.8} aria-hidden="true" />;
};

const Skills = () => (
  <Section label="Stack" title="Tools I use">
    <div className="space-y-5">
      {groups.map((g) => (
        <div key={g.label} className="grid gap-2 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
          <h4 className="pt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">{g.label}</h4>
          <BlurReveal stagger={0.025} className="flex flex-wrap gap-1.5">
            {g.items.map(({ name, icon }) => (
              <BlurReveal.Item
                key={name}
                as="span"
                y={6}
                blur={4}
                whileHover={{ y: -2 }}
                className="inline-flex cursor-default items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-ink-2 transition-colors hover:border-ink-3/60 hover:text-ink"
              >
                <Logo icon={icon} />
                {name}
              </BlurReveal.Item>
            ))}
          </BlurReveal>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
