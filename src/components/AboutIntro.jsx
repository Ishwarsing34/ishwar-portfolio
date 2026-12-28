import Section from "./Section";
import ScrollRevealText from "./fx/ScrollRevealText";

/** Short About summary on Home, right under the hero. The full story lives on /about. */
const AboutIntro = () => (
  <Section id="about" label="About">
    <ScrollRevealText as="h2" className="text-balance font-serif text-3xl leading-snug tracking-tight sm:text-4xl">
      AI and backend engineer building agentic systems and the distributed infrastructure that orchestrates them.
    </ScrollRevealText>
    <p className="mt-5 text-pretty text-[15px] leading-7 text-ink-2">
      Multi-agent workflows, RAG pipelines and MCP tooling on top. Event-driven services, message queues and
      low-latency APIs underneath. Guardrails, evals and tracing wired through every layer.
    </p>
  </Section>
);

export default AboutIntro;
