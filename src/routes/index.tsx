import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { HomeArtVerseHero } from "@/components/site/HomeArtVerseHero";
import { Button } from "@/components/ui/button";
import { Reveal, SectionHead } from "@/components/site/Reveal";
import { ShineWrap } from "@/components/site/ShineButton";
import { HomeBelowBannerBento } from "@/components/site/HomeBelowBannerBento";
import { HomeWhatWeDoBento } from "@/components/site/HomeWhatWeDoBento";
import { SiteContainer } from "@/components/site/SiteContainer";
import { projects, process, whyUs, industries } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KRAFTIC-AI | AI Development, Software Engineering & Digital Innovation" },
      { name: "description", content: "KRAFTIC-AI builds intelligent AI applications, custom software, MERN stack platforms, SaaS products and digital experiences to help businesses innovate and grow." },
      { property: "og:title", content: "KRAFTIC-AI | AI Development, Software Engineering & Digital Innovation" },
      { property: "og:description", content: "We engineer ideas into intelligent reality — AI, software and digital products." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "/kraftic-ai-logo.png" },
      { name: "twitter:image", content: "/kraftic-ai-logo.png" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <HomeArtVerseHero />

      <HomeBelowBannerBento />

      <HomeWhatWeDoBento />

      <SiteContainer as="section" className="home-landing-section section-navy rounded-[2rem] py-16 pt-24 sm:py-20 sm:pt-28 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead label="Featured Projects" italic="Real" title="Solutions. Real Engineering." />
          <Button asChild variant="glass" size="sm" className="label-mono">
            <Link to="/portfolio">See all</Link>
          </Button>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <Link to="/portfolio/$slug" params={{ slug: p.slug }} className="panel group block h-full overflow-hidden">
                <div className="relative h-44 overflow-hidden border-b grid-bg">
                  <div className="absolute inset-x-0 top-1/2 h-px scan" />
                  <p className="font-display absolute inset-0 grid place-items-center text-3xl transition-transform duration-700 group-hover:scale-110">{p.name}</p>
                </div>
                <div className="p-6">
                  <p className="label-mono text-accent">{p.kind}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </SiteContainer>

      <SiteContainer as="section" className="home-landing-section pt-20 sm:pt-28 md:pt-32">
        <SectionHead center label="Industries" italic="Where" title="We Engineer Solutions." />
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {industries.map((ind) => (
            <span key={ind} className="label-mono glass-pill px-4 py-2 text-sm text-muted-foreground">
              {ind}
            </span>
          ))}
        </div>
      </SiteContainer>

      <SiteContainer as="section" className="home-landing-section pt-20 sm:pt-28 md:pt-32">
        <SectionHead label="Why KRAFTIC-AI" italic="One" title="Technology Partner. Multiple Engineering Capabilities." />
        <div className="mt-14 grid gap-px md:grid-cols-2">
          {whyUs.map((t, i) => (
            <Reveal key={t} delay={i * 60} className="border-t pt-6">
              <p className="label-mono text-accent">0{i + 1}</p>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{t}</p>
            </Reveal>
          ))}
        </div>
      </SiteContainer>

      <SiteContainer as="section" className="home-landing-section pt-20 sm:pt-28 md:pt-32">
        <SectionHead center label="Process" italic="How" title="We Deliver." />
        <ol className="mx-auto mt-14 max-w-2xl space-y-4">
          {process.map((step, i) => (
            <Reveal key={step} delay={i * 50} className="flex gap-4 text-left">
              <span className="label-mono shrink-0 text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-muted-foreground">{step}</span>
            </Reveal>
          ))}
        </ol>
      </SiteContainer>

      <SiteContainer as="section" className="home-landing-section pb-8 pt-20 sm:pt-28 md:pt-32">
        <div className="panel mx-auto max-w-3xl p-12 text-center">
          <p className="font-display text-4xl md:text-5xl">
            Ready to <em className="text-glow">engineer</em> what&apos;s next?
          </p>
          <Button asChild size="lg" className="label-mono mt-8">
            <Link to="/contact">
              Start a Project <ArrowRight />
            </Link>
          </Button>
        </div>
      </SiteContainer>
    </>
  );
}