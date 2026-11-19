import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Brain, Code2, PenTool, ShoppingBag, Cloud, Workflow } from "lucide-react";
import { HeroBannerVideo } from "@/components/site/HeroBannerVideo";
import { HeroBannerCurve } from "@/components/site/HeroBannerCurve";
import { Button } from "@/components/ui/button";
import { Reveal, SectionHead } from "@/components/site/Reveal";
import { ShineWrap } from "@/components/site/ShineButton";
import { HomeBelowHero } from "@/components/site/HomeBelowHero";
import { SiteContainer } from "@/components/site/SiteContainer";
import { capabilities, whatWeDo, projects, process, whyUs, industries } from "@/lib/content";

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

const icons = [Brain, Code2, PenTool, ShoppingBag, Cloud, Workflow];

function Home() {
  return (
    <>
      <section className="hero-banner relative flex min-h-[92svh] items-center overflow-hidden pb-[4.5rem] md:pb-[7rem]">
        <HeroBannerVideo />
        <div className="absolute inset-0 hero-veil" />
        <div className="glow-orb pointer-events-none absolute left-1/3 top-1/3 h-96 w-96 float-soft" />
        <div className="glow-orb pointer-events-none absolute right-[12%] top-[18%] h-64 w-64 opacity-50" style={{ animationDelay: "-4s" }} />
        <SiteContainer className="relative z-10 pt-24 text-center">
          <div className="mx-auto max-w-4xl">
            <p className="rise label-mono glass-pill inline-flex items-center gap-2 px-4 py-1.5 text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-primary pulse-dot" /> Intelligence. Engineering. Innovation.
            </p>
            <h1 className="rise font-display mt-7 text-5xl leading-[1] md:text-8xl" style={{ animationDelay: "120ms" }}>
              We Don't Just Build Technology. <em className="text-shimmer not-italic">We Engineer</em> What Comes Next.
            </h1>
            <p className="rise mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg" style={{ animationDelay: "260ms" }}>
              KRAFTIC-AI is an AI and digital engineering company helping businesses transform ambitious ideas into intelligent products, powerful software and scalable digital experiences.
            </p>
            <div className="rise mt-9 flex flex-wrap justify-center gap-3" style={{ animationDelay: "400ms" }}>
              <ShineWrap>
                <Button asChild size="lg" className="label-mono">
                  <Link to="/contact">
                    Start a Project <ArrowRight />
                  </Link>
                </Button>
              </ShineWrap>
              <Button asChild size="lg" variant="glass" className="label-mono">
                <Link to="/portfolio">Explore Our Work</Link>
              </Button>
            </div>
          </div>
        </SiteContainer>
        <HeroBannerCurve />
      </section>

      <section className="glass-strip relative z-10 -mt-px bg-background">
        <SiteContainer className="relative overflow-hidden py-5">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent md:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent md:w-16" />
          <div className="marquee flex w-max gap-10">
            {[...capabilities, ...capabilities].map((c, i) => (
              <span key={i} className="label-mono flex items-center gap-10 whitespace-nowrap text-muted-foreground">
                {c}
                <span className="text-accent">✦</span>
              </span>
            ))}
          </div>
        </SiteContainer>
      </section>

      <HomeBelowHero />

      <SiteContainer as="section">
        <SectionHead label="What We Do" italic="Technology" title="Built Around Your Ambition." text="We help businesses identify opportunities, develop digital strategies and build technology that creates measurable value." />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {whatWeDo.map((w, i) => {
            const I = icons[i] ?? Brain;
            return (
              <Reveal key={w.t} delay={i * 80}>
                <Link to="/services/$slug" params={{ slug: w.slug }} className="panel panel-tilt group flex h-full flex-col p-7">
                  <div className="flex items-center justify-between">
                    <I className="h-6 w-6 text-accent" />
                    <span className="label-mono text-muted-foreground">0{i + 1}</span>
                  </div>
                  <h3 className="font-display mt-10 text-2xl">{w.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{w.d}</p>
                  <span className="label-mono mt-6 inline-flex items-center gap-1 text-accent opacity-0 transition-opacity group-hover:opacity-100">
                    Learn more <ArrowUpRight className="h-3 w-3" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </SiteContainer>

      <SiteContainer as="section" className="section-navy rounded-[2rem] py-20 pt-32 md:px-10">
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

      <SiteContainer as="section" className="pt-32">
        <SectionHead center label="Our Process" italic="From Idea" title="to Intelligent Reality." />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-4 lg:grid-cols-7">
          {process.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 70} className="bg-background p-5 transition-colors hover:bg-surface">
              <p className="label-mono text-accent">0{i + 1}</p>
              <p className="font-display mt-6 text-2xl">{t}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </ol>
      </SiteContainer>

      <SiteContainer as="section" className="pt-32">
        <SectionHead label="Why KRAFTIC-AI" italic="One" title="Technology Partner. Multiple Engineering Capabilities." />
        <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {whyUs.map(([t, d], i) => (
            <Reveal key={t} delay={i * 60} className="border-t pt-6">
              <h3 className="text-lg font-medium">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
      </SiteContainer>

      <SiteContainer as="section" className="pt-32">
        <SectionHead label="Industries" italic="Industries" title="We Can Serve." text="Our capabilities can support digital transformation across multiple industries." />
        <Reveal className="mt-10 flex flex-wrap gap-2">
          {industries.map((x) => (
            <span key={x} className="rounded-sm border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground">
              {x}
            </span>
          ))}
        </Reveal>
      </SiteContainer>

      <SiteContainer as="section" className="pb-8 pt-32">
        <Reveal className="panel border-beam relative overflow-hidden p-10 text-center md:p-20">
          <div className="glow-orb pointer-events-none absolute -top-20 left-1/2 h-72 w-[40rem] -translate-x-1/2" />
          <h2 className="font-display relative text-4xl md:text-6xl">
            Have an Idea? <em className="text-glow">Let's Engineer It.</em>
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-muted-foreground">Every great digital product starts with an idea. Let's discuss what you want to build and how we can bring it to life.</p>
          <Button asChild size="lg" className="label-mono relative mt-8">
            <Link to="/contact">
              Start Your Project <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </SiteContainer>
    </>
  );
}