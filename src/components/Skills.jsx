import Section from "./Section";
import BlurReveal from "./fx/BlurReveal";

// Grouped from the tech used across github.com/Ishwarsing34 repos, plus earlier self-listed skills.
const groups = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "C++", "C", "SQL"] },
  {
    label: "AI / LLM",
    items: ["LangChain", "LangGraph", "RAG", "Multi-agent systems", "MCP", "Vercel AI SDK", "OpenAI API", "Gemini", "Hugging Face", "Pinecone", "FAISS", "LangSmith"],
  },
  { label: "Frontend", items: ["React", "Next.js", "Redux", "Tailwind CSS", "Framer Motion", "React Native", "Figma"] },
  { label: "Backend", items: ["Node.js", "Express", "FastAPI", "WebSockets", "BullMQ", "RabbitMQ"] },
  {
    label: "Data & infra",
    items: ["PostgreSQL", "Prisma", "MongoDB", "Redis", "MySQL", "Supabase", "Docker", "Turborepo", "AWS", "Vercel", "Vitest"],
  },
];

const Skills = () => (
  <Section label="Stack" title="Tools I use">
    <div className="space-y-5">
      {groups.map((g) => (
        <div key={g.label} className="grid gap-2 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
          <h4 className="pt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">{g.label}</h4>
          <BlurReveal stagger={0.025} className="flex flex-wrap gap-1.5">
            {g.items.map((name) => (
              <BlurReveal.Item
                key={name}
                as="span"
                y={6}
                blur={4}
                whileHover={{ y: -2 }}
                className="inline-flex cursor-default items-center rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-ink-2 transition-colors hover:border-ink-3/60 hover:text-ink"
              >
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
