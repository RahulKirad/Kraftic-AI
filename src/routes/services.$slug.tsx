import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/content";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    const title = s ? `${s.title} | KRAFTIC-AI` : "Service not found | KRAFTIC-AI";
    const desc = s ? s.intro : "This service could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(s ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 pt-48 text-center">
      <h1 className="font-display text-5xl">Service not found</h1>
      <Button asChild className="mt-8"><Link to="/services">All services</Link></Button>
    </div>
  ),
  component: ServicePage,
});

function ServicePage() {
  const { service: s } = Route.useLoaderData();
  return (
    <>
      <PageHero label={s.title} title={s.headline} text={s.intro} />
      <section className="mx-auto grid max-w-6xl gap-4 px-6 md:grid-cols-2">
        {s.groups.map((g, i) => (
          <Reveal key={g.name} delay={i * 80} className="panel p-8">
            <p className="label-mono text-muted-foreground">0{i + 1}</p>
            <h2 className="font-display mt-5 text-3xl">{g.name}</h2>
            {g.text && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{g.text}</p>}
            <ul className="mt-6 flex flex-wrap gap-2">
              {g.items.map((it) => <li key={it} className="rounded-sm border bg-background/40 px-3 py-1.5 text-xs text-muted-foreground">{it}</li>)}
            </ul>
          </Reveal>
        ))}
      </section>
      <section className="mx-auto mt-20 max-w-6xl px-6">
        <Reveal className="flex flex-wrap items-center justify-between gap-6 border-y py-10">
          <p className="font-display text-3xl">Ready to build with <em className="text-glow">{s.short}</em>?</p>
          <Button asChild size="lg" className="label-mono"><Link to="/contact">Start a Project <ArrowRight /></Link></Button>
        </Reveal>
        <div className="mt-10 flex flex-wrap gap-2">
          {services.filter((x) => x.slug !== s.slug).map((x) => (
            <Button key={x.slug} asChild variant="glass" size="sm"><Link to="/services/$slug" params={{ slug: x.slug }}>{x.short}</Link></Button>
          ))}
        </div>
      </section>
    </>
  );
}
