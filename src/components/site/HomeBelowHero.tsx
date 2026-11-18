import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import terrain from "@/assets/terrain.jpg";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { projects, whatWeDo } from "@/lib/content";

const pipelineSteps = [
  { label: "Discover", cmd: "$ kraftic discovery" },
  { label: "Engineer", cmd: "$ kraftic build" },
  { label: "Validate", cmd: "$ kraftic test" },
  { label: "Deploy", cmd: "$ kraftic ship" },
] as const;

const capabilityServices = whatWeDo.slice(0, 3);

const floatCards = [
  {
    title: projects[0]?.name ?? "Flux Corporation",
    meta: "Corporate Website • Responsive UX • Live",
    badge: "Deployed",
    highlight: false,
  },
  {
    title: projects[2]?.name ?? "Kalkata Jewels",
    meta: "B2B Platform • Gold-rate tools • Custom orders",
    badge: "Available",
    highlight: true,
  },
] as const;

export function HomeBelowHero() {
  const [primaryProject, secondaryProject] = projects;

  return (
    <>
      <SiteContainer as="section" className="pb-6 pt-14 md:pt-20">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-4xl leading-[1.05] text-foreground md:text-6xl lg:text-[4.25rem]">
            <em className="text-shimmer not-italic">Engineering Lab.</em> Build self-improving digital products with
            AI, software and design in one stack.
          </h2>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="label-mono rounded-full px-8">
              <Link to="/contact">
                Start a Project <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="glass" className="label-mono rounded-full px-8">
              <Link to="/portfolio">Explore Our Work</Link>
            </Button>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Reveal className="bento-card min-h-[22rem] p-6 md:p-8">
            <p className="label-mono text-muted-foreground">Delivery pipeline</p>
            <div className="relative mt-8 flex min-h-[14rem] items-center justify-center">
              <div className="pipeline-hub" />
              <div className="pipeline-diamond" />
              {pipelineSteps.map((step, i) => (
                <div key={step.label} className={`pipeline-node pipeline-node-${i}`}>
                  <span className="pipeline-dot" />
                  <p className="label-mono text-[0.62rem] text-foreground">{step.label}</p>
                  <code className="mt-1 block font-mono text-[0.65rem] text-accent/90">{step.cmd}</code>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="bento-card min-h-[22rem] p-6 md:p-8">
            <p className="label-mono text-muted-foreground">Featured delivery</p>
            <div className="mt-6 space-y-3">
              <div className="bento-nested p-5">
                <p className="font-mono text-sm text-muted-foreground">
                  kraftic-ai/<span className="text-foreground">{primaryProject?.slug ?? "flux-corporation"}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{primaryProject?.description}</p>
                <Button asChild size="sm" className="label-mono mt-5 rounded-full">
                  <Link to="/portfolio/$slug" params={{ slug: primaryProject?.slug ?? "flux-corporation" }}>
                    Evaluate <ArrowRight />
                  </Link>
                </Button>
              </div>
              <div className="bento-nested bento-nested-dim p-5">
                <p className="font-mono text-sm text-muted-foreground">
                  kraftic-ai/<span className="text-foreground">{secondaryProject?.slug ?? "cottonunique"}</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground/80">{secondaryProject?.kind}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </SiteContainer>

      <SiteContainer as="section" className="pb-20 md:pb-28">
        <Reveal className="showcase-bento bento-card overflow-hidden">
          <div className="grid lg:grid-cols-[3fr_2fr]">
            <div className="showcase-visual relative min-h-[24rem] lg:min-h-[36rem]">
              <img src={terrain} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-br from-background/30 via-background/50 to-background/80" />
              <div className="relative flex h-full items-center justify-center p-6 md:p-10">
                <div className="w-full max-w-md space-y-4">
                  {floatCards.map((card) => (
                    <div
                      key={card.title}
                      className={card.highlight ? "glass-float glass-float-active" : "glass-float"}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="label-mono text-muted-foreground">Project</span>
                        <span className="label-mono text-accent">{card.badge}</span>
                      </div>
                      <h4 className="mt-3 font-display text-2xl">{card.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.meta}</p>
                      {card.highlight && (
                        <p className="mt-4 font-mono text-sm text-accent">Featured delivery</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center border-t border-border p-8 md:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Engineering capabilities</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                From intelligent automation to production-ready platforms, we combine strategy, design and engineering
                to ship software your teams can run and grow.
              </p>
              <Button asChild className="label-mono mt-7 w-fit rounded-full px-6">
                <Link to="/contact">
                  Get a quote <ArrowRight />
                </Link>
              </Button>

              <div className="mt-10 divide-y divide-border">
                {capabilityServices.map((item) => (
                  <div key={item.t} className="py-6 first:pt-0 last:pb-0">
                    <h4 className="font-medium text-foreground">{item.t}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.d}</p>
                    <Link
                      to="/services/$slug"
                      params={{ slug: item.slug }}
                      className="label-mono mt-3 inline-flex items-center gap-1 text-accent hover:underline"
                    >
                      Learn more <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </SiteContainer>
    </>
  );
}