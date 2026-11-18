import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { projects } from "@/lib/content";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Our Work | KRAFTIC-AI Portfolio" },
      { name: "description", content: "Real solutions, real applications, real engineering: digital products KRAFTIC-AI has worked on." },
      { property: "og:title", content: "Our Work | KRAFTIC-AI Portfolio" },
      { property: "og:description", content: "Real solutions, real applications, real engineering: digital products KRAFTIC-AI has worked on." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <>
      <PageHero label="Featured Projects" italic="Real Solutions." title="Real Applications. Real Engineering." text="We believe the best way to demonstrate our capabilities is through the digital products and applications we have worked on." />
      <section className="mx-auto max-w-6xl space-y-4 px-6">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 80}>
            <Link to="/portfolio/$slug" params={{ slug: p.slug }} className="panel group grid gap-8 p-8 md:grid-cols-[1fr_1.3fr] md:p-12">
              <div>
                <p className="label-mono text-accent">0{i + 1} · {p.kind}</p>
                <h2 className="font-display mt-6 text-5xl transition-transform duration-500 group-hover:translate-x-2 md:text-6xl">{p.name}</h2>
              </div>
              <div>
                <p className="leading-relaxed text-muted-foreground">{p.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">{p.focus.map((f) => <li key={f} className="rounded-sm border px-3 py-1 text-xs text-muted-foreground">{f}</li>)}</ul>
                <span className="label-mono mt-8 inline-flex items-center gap-1 text-foreground group-hover:text-accent">View case <ArrowUpRight className="h-3 w-3" /></span>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>
    </>
  );
}
