import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HomeFrostHero } from "@/components/site/HomeFrostHero";
import { InteractiveParticlesSection } from "@/components/site/InteractiveParticlesSection";
import { Reveal, SectionHead } from "@/components/site/Reveal";
import { HomeFeaturedProjectsStack } from "@/components/site/HomeFeaturedProjectsStack";
import { SiteContainer } from "@/components/site/SiteContainer";
import { whatWeDo, process, whyUs, industries } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KRAFTIC-AI | AI Development, Software Engineering & Digital Innovation" },
      { name: "description", content: "KRAFTIC-AI builds intelligent AI applications, custom software, MERN stack platforms, SaaS products and digital experiences to help businesses innovate and grow." },
      { property: "og:title", content: "KRAFTIC-AI | AI Development, Software Engineering & Digital Innovation" },
      { property: "og:description", content: "We engineer ideas into intelligent reality — AI, software and digital products." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <HomeFrostHero />

      <InteractiveParticlesSection className="scroll-mt-24">
        <SiteContainer as="div" className="py-20 sm:py-28">
        <div id="capabilities" className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            label="What We Do"
            italic="Intelligence"
            title="Built Around Your Ambition."
            text="From generative AI and full-stack platforms to product design and cloud deployment, we engineer systems built to perform."
          />
          <Link to="/services" className="frost-pill-cta text-xs uppercase tracking-[0.14em]">
            All Services <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {whatWeDo.map((item, i) => (
            <Reveal key={item.t} delay={i * 55}>
              <Link
                to="/services/$slug"
                params={{ slug: item.slug }}
                className="frost-card group flex h-full flex-col justify-between p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="label-mono text-accent">0{i + 1}</span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                  <h3 className="font-display mt-5 text-xl text-foreground uppercase">{item.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.d}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        </SiteContainer>
      </InteractiveParticlesSection>

      <HomeFeaturedProjectsStack />

      <SiteContainer as="section" className="py-20 sm:py-28">
        <SectionHead label="Why KRAFTIC-AI" italic="One Partner." title="Full-Stack Precision." />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {whyUs.map(([title, desc], i) => (
            <Reveal key={title} delay={i * 50} className="frost-card p-7">
              <p className="label-mono text-accent">0{i + 1}</p>
              <h3 className="font-display mt-4 text-lg text-foreground uppercase">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </Reveal>
          ))}
        </div>
      </SiteContainer>

      <SiteContainer as="section" className="border-t border-border/60 py-20 sm:py-28">
        <SectionHead label="Delivery Process" italic="Seven Steps" title="From Idea to Production." />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.map(([step, desc], i) => (
            <Reveal as="li" key={step} delay={i * 45} className="frost-card p-6">
              <span className="label-mono text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display mt-3 text-lg text-foreground uppercase">{step}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </Reveal>
          ))}
        </ol>
      </SiteContainer>

      <SiteContainer as="section" className="border-t border-border/60 py-20 sm:py-24">
        <SectionHead center label="Industries" italic="Where" title="We Engineer Solutions." />
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {industries.map((ind) => (
            <span
              key={ind}
              className="rounded-full border border-border bg-card/50 px-4 py-2 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur-md transition-colors hover:border-accent/50 hover:text-foreground"
            >
              {ind}
            </span>
          ))}
        </div>
      </SiteContainer>

      <SiteContainer as="section" className="pt-8 pb-6">
        <div className="frost-card relative mx-auto max-w-4xl p-10 text-center sm:p-14">
          <p className="label-mono text-accent">Start Building</p>
          <h2 className="font-display mt-4 text-3xl text-foreground uppercase sm:text-5xl">
            Ready to <span className="text-accent">Engineer</span> What&apos;s Next?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Tell us about your AI application, custom platform, or digital product vision and we&apos;ll map the architecture together.
          </p>
          <Link to="/contact" className="frost-pill-cta mt-8 inline-flex px-8 py-3 text-sm">
            Start a Project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SiteContainer>
    </>
  );
}