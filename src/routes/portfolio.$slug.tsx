import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/content";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    const title = p ? `${p.name} — ${p.kind} | KRAFTIC-AI` : "Project not found | KRAFTIC-AI";
    const desc = p ? p.description : "This project could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(p ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 pt-48 text-center">
      <h1 className="font-display text-5xl">Project not found</h1>
      <Button asChild className="mt-8"><Link to="/portfolio">All projects</Link></Button>
    </div>
  ),
  component: ProjectPage,
});

function ProjectPage() {
  const { project: p } = Route.useLoaderData();
  return (
    <>
      <PageHero label={p.kind} title={p.name} text={p.description} />
      <section className="portfolio-detail-grid mx-auto grid max-w-6xl gap-4 px-6 md:grid-cols-[1.4fr_1fr]">
        <Reveal className="panel p-8">
          <p className="label-mono text-accent">Project focus</p>
          <ul className="mt-6 divide-y">
            {p.focus.map((f, i) => (
              <li key={f} className="flex items-center gap-6 py-4">
                <span className="label-mono text-muted-foreground">0{i + 1}</span>
                <span className="text-lg">{f}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120} className="panel portfolio-live-card flex flex-col p-8">
          <div>
            <p className="label-mono text-accent">Live website</p>
            <p className="mt-3 break-all font-mono text-sm text-muted-foreground">{p.url}</p>
          </div>
          <div className="portfolio-live-card__preview mt-5" aria-label={`Live preview of ${p.name}`}>
            <div className="portfolio-live-card__bezel">
              <iframe
                key={p.slug}
                src={p.url}
                title={`${p.name} live website`}
                className="portfolio-live-card__iframe"
                loading="lazy"
                tabIndex={-1}
              />
              <div className="portfolio-live-card__veil" aria-hidden />
            </div>
          </div>
          <Button asChild className="label-mono mt-6 w-full rounded-full">
            <a href={p.url} target="_blank" rel="noopener noreferrer">
              Visit site <ArrowUpRight />
            </a>
          </Button>
        </Reveal>
      </section>
      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap gap-2 px-6">
        {projects.filter((x) => x.slug !== p.slug).map((x) => (
          <Button key={x.slug} asChild variant="glass" size="sm"><Link to="/portfolio/$slug" params={{ slug: x.slug }}>{x.name}</Link></Button>
        ))}
      </div>
    </>
  );
}
