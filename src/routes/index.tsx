import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { HomeArtVerseHero } from "@/components/site/HomeArtVerseHero";
import { Button } from "@/components/ui/button";
import { Reveal, SectionHead } from "@/components/site/Reveal";
import { ShineWrap } from "@/components/site/ShineButton";
import { HomeBelowBannerBento } from "@/components/site/HomeBelowBannerBento";
import { HomeWhatWeDoBento } from "@/components/site/HomeWhatWeDoBento";
import { HomeFeaturedProjectsStack } from "@/components/site/HomeFeaturedProjectsStack";
import { SiteContainer } from "@/components/site/SiteContainer";
import { process, whyUs, industries } from "@/lib/content";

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

      <HomeFeaturedProjectsStack />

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