import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { services } from "@/lib/content";
import { getGroupIcon, getServiceIcon } from "@/lib/service-icons";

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
  const ServiceIcon = getServiceIcon(service.slug);
  const totalCapabilities = service.groups.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <>
      <PageHero label={service.short} title={service.headline} text={service.intro} />

      <SiteContainer as="section" className="pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
        {/* Top bar: back link + summary stats */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-5 sm:pb-6">
          <Link
            to="/services"
            className="label-mono inline-flex items-center gap-1.5 text-[0.65rem] text-muted-foreground transition-colors hover:text-accent sm:text-xs"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Services
          </Link>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-[0.65rem] text-accent sm:text-xs">
              <ServiceIcon className="h-3.5 w-3.5" />
              {service.title}
            </span>
            <span className="rounded-full border border-border bg-card/50 px-3 py-1 font-mono text-[0.65rem] text-muted-foreground sm:text-xs">
              {totalCapabilities} Deliverables
            </span>
          </div>
        </div>

        {/* Detailed capability group cards — 2 side by side when multiple practice areas exist */}
        <div
          className={
            service.groups.length > 1
              ? "mt-6 grid grid-cols-1 gap-4 sm:mt-8 md:grid-cols-2 lg:gap-6"
              : "mt-6 space-y-5 sm:mt-8"
          }
        >
          {service.groups.map((g, i) => {
            const GroupIcon = getGroupIcon(g.name, service.slug);
            return (
              <Reveal key={g.name} delay={i * 45} className="frost-card flex h-full flex-col p-4 sm:p-6 lg:p-7">
                <div className="flex items-start gap-3 sm:gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent sm:h-11 sm:w-11 sm:rounded-2xl">
                    <GroupIcon className="h-4.5 w-4.5 sm:h-5 sm:w-5" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <p className="label-mono text-[0.58rem] text-accent sm:text-[0.65rem]">
                      0{i + 1} · Practice Area
                    </p>
                    <h2 className="font-display mt-1 text-sm text-foreground uppercase sm:text-lg lg:text-xl">
                      {g.name}
                    </h2>
                    {g.text && (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {g.text}
                      </p>
                    )}
                  </div>
                </div>

                <ul
                  className={
                    service.groups.length > 1
                      ? "mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2"
                      : "mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
                  }
                >
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 rounded-xl border border-border/60 bg-background/45 px-2.5 py-2 text-xs text-foreground/90 transition-colors hover:border-accent/45 sm:px-3 sm:py-2"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        {/* CTA + Other services switcher */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-8">
          <Link to="/contact" className="frost-pill-cta inline-flex items-center gap-2 px-6 py-2.5 text-xs sm:text-sm">
            Start a {service.short} Project <ArrowRight className="h-4 w-4" />
          </Link>

          <div className="flex flex-wrap gap-2">
            {services
              .filter((x) => x.slug !== service.slug)
              .map((other) => {
                const OtherIcon = getServiceIcon(other.slug);
                return (
                  <Link
                    key={other.slug}
                    to="/services/$slug"
                    params={{ slug: other.slug }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/45 px-3 py-1.5 text-[0.68rem] text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground sm:text-xs"
                  >
                    <OtherIcon className="h-3.5 w-3.5 text-accent" />
                    {other.short}
                  </Link>
                );
              })}
          </div>
        </div>
      </SiteContainer>
    </>
  );
}
