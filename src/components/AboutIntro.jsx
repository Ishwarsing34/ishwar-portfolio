import { Label } from "./fx/Primitives";

/** Short About summary on Home, right under the hero. Static on purpose: no fade or scroll reveal. */
const AboutIntro = () => (
  <section id="about" className="py-12">
    <Label className="mb-2 text-ink-3">About</Label>
    <h2 className="text-balance font-serif text-3xl leading-snug tracking-tight sm:text-4xl">
      AI and backend engineer building agentic systems and the distributed infrastructure that orchestrates them.
    </h2>
    <p className="mt-5 text-pretty text-[15px] leading-7 text-ink-2">
      Multi-agent workflows, RAG pipelines and MCP tooling on top. Event-driven services, message queues and
      low-latency APIs underneath. Guardrails, evals and tracing wired through every layer.
    </p>
  </section>
);

export default AboutIntro;
