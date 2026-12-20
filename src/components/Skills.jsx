import { Code2, FileJson, Atom, Smartphone, Figma, Database, Server, Cloud, Box, Layers } from "lucide-react";
import Section from "./Section";
import BlurReveal from "./fx/BlurReveal";

const skills = [
  { name: "JavaScript", icon: Code2 },
  { name: "TypeScript", icon: FileJson },
  { name: "Next.js", icon: Atom },
  { name: "React Native", icon: Smartphone },
  { name: "React", icon: Atom },
  { name: "Figma", icon: Figma },
  { name: "MongoDB", icon: Database },
  { name: "PostgreSQL", icon: Database },
  { name: "Supabase", icon: Server },
  { name: "MySQL", icon: Database },
  { name: "Turborepo", icon: Layers },
  { name: "Docker", icon: Box },
  { name: "AWS", icon: Cloud },
  { name: "Redux", icon: Layers },
];

const Skills = () => (
  <Section label="Stack" title="Tools I use">
    <BlurReveal stagger={0.03} className="flex flex-wrap gap-2">
      {skills.map(({ name, icon: Icon }) => (
        <BlurReveal.Item
          key={name}
          as="span"
          y={6}
          blur={4}
          whileHover={{ y: -2 }}
          className="inline-flex cursor-default items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-ink-2 transition-colors hover:border-ink-3/60 hover:text-ink"
        >
          <Icon size={14} strokeWidth={1.8} />
          {name}
        </BlurReveal.Item>
      ))}
    </BlurReveal>
  </Section>
);

export default Skills;
