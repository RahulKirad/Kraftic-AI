import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { capabilities, process, projects } from "@/lib/content";

const [discover, , , engineer, , deploy] = process;
const featured = projects[0];

export function HomeBelowBannerBento() {
  return (
    <section className="home-bento-pattern relative z-10 bg-background pt-10 pb-16 md:pt-14 md:pb-24">
      <SiteContainer>
        <Reveal className="flex flex-wrap justify-center gap-2 md:justify-start">
          {capabilities.slice(0, 8).map((c) => (
            <span
              key={c}
              className="bento-pattern-chip label-mono rounded-full border border-[var(--glass-border)] bg-card/60 px-4 py-2 text-[0.65rem] text-muted-foreground backdrop-blur-sm"
            >
              {c}
            </span>
          ))}
        </Reveal>

        <div className="relative mt-8">
          <span className="bento-pattern-badge label-mono">KRAFTIC-AI</span>

          <div className="grid gap-4 lg:grid-cols-12">
            <Reveal className="bento-pattern-card bento-pattern-card--light flex min-h-[26rem] flex-col justify-between p-7 md:p-9 lg:col-span-6 lg:row-span-2">
              <div>
                <p className="label-mono text-primary">Delivery framework</p>
                <h2 className="font-display mt-5 max-w-md text-3xl leading-tight text-foreground md:text-4xl">
                  How we engineer products: a step-by-step guide
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  From discovery through deployment, we align strategy, design and engineering in one delivery motion.
                </p>
              </div>
              <div className="bento-pattern-orb" aria-hidden />
            </Reveal>

            <Reveal delay={80} className="bento-pattern-card bento-pattern-card--light relative min-h-[26rem] overflow-hidden p-0 lg:col-span-3">
              <div className="bento-pattern-visual bento-pattern-visual--b" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="bento-pattern-nested rounded-2xl p-5">
                  <p className="font-display text-4xl text-primary">01</p>
                  <h3 className="label-mono mt-3 text-foreground">{discover[0]}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{discover[1]}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="bento-pattern-card bento-pattern-card--light relative min-h-[26rem] p-6 md:p-7 lg:col-span-3">
              <p className="bento-pattern-vertical label-mono text-muted-foreground/80">{engineer[0]}</p>
              <div className="bento-pattern-visual bento-pattern-visual--c mt-6 min-h-[10rem] rounded-2xl" aria-hidden />
              <div className="mt-6">
                <p className="font-display text-4xl text-primary">02</p>
                <h3 className="label-mono mt-2 text-foreground">{engineer[0]}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-4">{engineer[1]}</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} className="bento-pattern-card bento-pattern-card--dark mt-4 grid gap-8 p-7 md:p-10 lg:grid-cols-[minmax(0,14rem)_minmax(0,18rem)_1fr] lg:items-center">
            <div>
              <p className="font-display text-5xl text-primary-foreground/90">03</p>
              <h3 className="label-mono mt-4 text-primary-foreground">{deploy[0]}</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">{deploy[1]}</p>
            </div>

            <div className="bento-pattern-device mx-auto w-full max-w-[15rem] rounded-[1.75rem] border border-white/20 bg-black/35 p-3 shadow-[0_24px_60px_-20px_oklch(0.4_0.2_252_/_55%)] backdrop-blur">
              <div className="rounded-[1.25rem] border border-white/10 bg-gradient-to-b from-primary/25 to-background/90 p-4">
                <p className="label-mono text-[0.6rem] text-primary-foreground/70">Live delivery</p>
                <p className="mt-2 font-display text-xl text-primary-foreground">{featured?.name ?? "Flux Corporation"}</p>
                <p className="mt-2 text-xs leading-relaxed text-primary-foreground/70">
                  Production-ready release with monitoring and handover.
                </p>
                <span className="label-mono mt-4 inline-flex rounded-full bg-primary px-3 py-1 text-[0.6rem] text-primary-foreground">
                  Deployed
                </span>
              </div>
            </div>

            <div className="lg:pl-4">
              <p className="text-sm leading-relaxed text-primary-foreground/80 md:text-base">
                Receive clear milestones, staging previews and launch confirmation once your platform is live — with
                documentation and support for your team.
              </p>
              <Button asChild className="label-mono mt-6 rounded-full">
                <Link to="/contact">
                  Start a Project <ArrowRight />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </SiteContainer>
    </section>
  );
}