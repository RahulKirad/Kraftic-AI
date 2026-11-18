import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, SectionHead } from "@/components/site/Reveal";
import { stack, process } from "@/lib/content";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: [
      { title: "Technology Stack & Process | KRAFTIC-AI" },
      { name: "description", content: "The technologies behind what KRAFTIC-AI builds — React, Node.js, OpenAI, Gemini, Ollama, Qdrant and more — and our seven-step delivery process." },
      { property: "og:title", content: "Technology Stack & Process | KRAFTIC-AI" },
      { property: "og:description", content: "The technologies behind what KRAFTIC-AI builds — React, Node.js, OpenAI, Gemini, Ollama, Qdrant and more — and our seven-step delivery process." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Technology,
});

function Technology() {
  return (
    <>
      <PageHero label="Technology Stack" italic="The Technologies" title="Behind What We Build." />
      <section className="mx-auto max-w-6xl px-6">
        <div className="divide-y border-y">
          {stack.map(([cat, items], i) => (
            <Reveal key={cat} delay={i * 50} className="grid gap-4 py-8 md:grid-cols-[1fr_2fr]">
              <p className="font-display text-2xl">{cat}</p>
              <div className="flex flex-wrap gap-2">
                {items.map((t) => <span key={t} className="rounded-sm border bg-surface px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-accent/60 hover:text-accent">{t}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto mt-32 max-w-6xl px-6">
        <SectionHead label="Our Development Process" italic="From Idea" title="to Intelligent Reality." />
        <ol className="relative mt-14 space-y-4 border-l border-accent/30 pl-8">
          {process.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 60} className="panel relative p-6">
              <span className="absolute -left-[2.45rem] top-7 h-3 w-3 rounded-full bg-accent pulse-dot" />
              <p className="label-mono text-accent">0{i + 1} — {t}</p>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
