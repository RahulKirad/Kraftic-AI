import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HomeFrostHero } from "@/components/site/HomeFrostHero";
import { InteractiveParticlesSection } from "@/components/site/InteractiveParticlesSection";
import { Reveal, SectionHead } from "@/components/site/Reveal";
import { HomeFeaturedProjectsStack } from "@/components/site/HomeFeaturedProjectsStack";
import { SiteContainer } from "@/components/site/SiteContainer";
import { DeliveryProcess } from "@/components/site/DeliveryProcess";
import { whatWeDo, whyUs, industries } from "@/lib/content";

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

function CapabilitiesCards() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const slide = (direction: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(":scope > .reveal");
    const gap = Number.parseFloat(getComputedStyle(el).columnGap || getComputedStyle(el).gap) || 8;
    const distance = (card?.getBoundingClientRect().width ?? el.clientWidth / 2) + gap;
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <div className="capabilities-cards-wrap relative md:contents">
      <button type="button" className="capabilities-arrow capabilities-arrow--prev md:hidden" aria-label="Previous services" onClick={() => slide(-1)}>
        <ChevronLeft className="h-3.5 w-3.5" />
      </button>
      <div ref={scrollerRef} className="capabilities-cards mt-5 flex gap-2 overflow-x-auto md:grid md:grid-cols-2 md:gap-2.5 md:overflow-visible lg:mt-10 lg:grid-cols-3 lg:gap-4">
        {whatWeDo.map((item, i) => (
          <Reveal key={item.t} delay={i * 55}>
            <Link
              to="/services/$slug"
              params={{ slug: item.slug }}
              className="frost-card group flex h-full flex-col justify-between p-2.5 sm:p-3 lg:p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="label-mono text-[0.65rem] text-accent lg:text-xs">0{i + 1}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent lg:h-4 lg:w-4" />
                </div>
                <h3 className="font-display mt-1.5 text-[0.65rem] leading-tight text-foreground uppercase sm:text-xs lg:mt-2.5 lg:text-sm">{item.t}</h3>
                <p className="mt-1 line-clamp-3 text-xs leading-snug text-muted-foreground sm:text-[0.8rem] lg:mt-2 lg:text-sm lg:leading-relaxed">{item.d}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <button type="button" className="capabilities-arrow capabilities-arrow--next md:hidden" aria-label="Next services" onClick={() => slide(1)}>
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function Home() {
  return (
    <>
      <HomeFrostHero />

      <InteractiveParticlesSection className="scroll-mt-24">
        <div id="capabilities" className="flex flex-wrap items-end justify-between gap-3 lg:gap-6">
          <SectionHead
            compact
            label="What We Do"
            italic="Intelligence"
            title="Built Around Your Ambition."
            text="From generative AI and full-stack platforms to product design and cloud deployment, we engineer systems built to perform."
          />
          <Link to="/services" className="frost-pill-cta hidden px-2 py-1 text-[0.58rem] uppercase tracking-[0.12em] md:inline-flex lg:px-4 lg:py-2.5 lg:text-xs lg:tracking-[0.14em]">
            All Services <ArrowUpRight className="h-2.5 w-2.5 lg:h-3.5 lg:w-3.5" />
          </Link>
        </div>

        <CapabilitiesCards />
      </InteractiveParticlesSection>

      <HomeFeaturedProjectsStack />

      <SiteContainer as="section" className="py-12 sm:py-16 lg:py-28">
        <SectionHead modest label="Why KRAFTIC-AI" italic="One Partner." title="Full-Stack Precision." />
        <div className="mt-6 grid gap-2.5 sm:gap-3 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-4">
          {whyUs.map(([title, desc], i) => (
            <Reveal key={title} delay={i * 50} className="frost-card p-4 sm:p-5 lg:p-7">
              <p className="label-mono text-[0.62rem] text-accent lg:text-[0.7rem]">0{i + 1}</p>
              <h3 className="font-display mt-2 text-sm text-foreground uppercase sm:text-base lg:mt-4 lg:text-lg">{title}</h3>
              <p className="mt-1.5 text-xs leading-snug text-muted-foreground sm:text-sm lg:mt-2.5 lg:leading-relaxed">{desc}</p>
            </Reveal>
          ))}
        </div>
      </SiteContainer>

      <SiteContainer as="section" className="border-t border-border/60 py-12 sm:py-16 lg:py-28">
        <SectionHead label="Delivery Process" italic="Seven Steps" title="From Idea to Production." />
        <DeliveryProcess />
      </SiteContainer>

      <SiteContainer as="section" className="border-t border-border/60 py-10 sm:py-14 lg:py-24">
        <SectionHead center label="Industries" italic="Where" title="We Engineer Solutions." />
        <div className="mt-5 flex flex-wrap justify-center gap-1.5 sm:mt-7 sm:gap-2 lg:mt-10 lg:gap-2.5">
          {industries.map((ind) => (
            <span
              key={ind}
              className="rounded-full border border-border bg-card/50 px-2.5 py-1 text-[0.65rem] font-medium tracking-wide text-muted-foreground backdrop-blur-md transition-colors hover:border-accent/50 hover:text-foreground sm:px-3 sm:py-1.5 sm:text-[0.7rem] lg:px-4 lg:py-2 lg:text-xs"
            >
              {ind}
            </span>
          ))}
        </div>
      </SiteContainer>

      <SiteContainer as="section" className="pt-4 pb-4 sm:pt-6 lg:pt-8 lg:pb-6">
        <div className="frost-card relative mx-auto max-w-4xl px-5 py-7 text-center sm:px-8 sm:py-9 lg:p-14">
          <p className="label-mono text-[0.6rem] text-accent sm:text-[0.66rem] lg:text-xs">Start Building</p>
          <h2 className="font-display mt-2 text-lg leading-tight text-foreground uppercase sm:mt-3 sm:text-2xl md:text-3xl lg:mt-4 lg:text-5xl">
            Ready to <span className="text-accent">Engineer</span> What&apos;s Next?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-muted-foreground sm:mt-3 sm:text-sm lg:mt-4 lg:text-base">
            Tell us about your AI application, custom platform, or digital product vision and we&apos;ll map the architecture together.
          </p>
          <Link to="/contact" className="frost-pill-cta mt-5 inline-flex px-5 py-2 text-xs sm:mt-6 sm:px-6 sm:py-2.5 sm:text-[0.8rem] lg:mt-8 lg:px-8 lg:py-3 lg:text-sm">
            Start a Project <ArrowRight className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
          </Link>
        </div>
      </SiteContainer>
    </>
  );
}