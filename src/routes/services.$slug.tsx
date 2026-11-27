import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { services } from "@/lib/content";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    const title = s ? `${s.title} | KRAFTIC-AI` : "Service | KRAFTIC-AI";
    return {
      meta: [{ title }, { name: "description", content: s?.intro ?? "" }],
    };
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { service } = Route.useLoaderData();
  return (
    <>
      <PageHero label={service.short} title={service.headline} text={service.intro} />
      <SiteContainer as="section" className="space-y-8 py-16 sm:py-24">
        {service.groups.map((g, i) => (
          <Reveal key={g.name} delay={i * 35} className="frost-card p-8">
            <h2 className="font-display text-xl text-foreground uppercase">{g.name}</h2>
            {g.text && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{g.text}</p>}
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {g.items.map((item) => (
                <li key={item} className="text-sm text-muted-foreground">
                  — {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
        <div className="pt-4">
          <Link to="/contact" className="frost-pill-cta inline-flex">
            Start a Project
          </Link>
        </div>
      </SiteContainer>
    </>
  );
}