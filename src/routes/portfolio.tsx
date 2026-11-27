import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { projects } from "@/lib/content";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio | KRAFTIC-AI" },
      { name: "description", content: "Selected digital products and platforms engineered by KRAFTIC-AI." },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <PageHero label="Our Work" italic="Projects" title="Built for Real Impact." text="Platforms, commerce experiences and corporate sites shipped for clients." />
      <SiteContainer as="section" className="grid gap-4 py-16 sm:grid-cols-2 sm:py-24">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 45}>
            <Link to="/portfolio/$slug" params={{ slug: p.slug }} className="frost-card group block p-8">
              <p className="label-mono text-accent">{p.kind}</p>
              <h2 className="font-display mt-4 text-2xl text-foreground uppercase">{p.name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-xs font-medium text-accent">
                View case study <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </SiteContainer>
    </>
  );
}