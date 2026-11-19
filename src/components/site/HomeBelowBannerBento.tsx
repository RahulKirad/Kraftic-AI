import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BentoLiveSitePreview } from "@/components/site/BentoLiveSitePreview";
import { BentoMotionClip } from "@/components/site/BentoMotionClip";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { capabilities, process, projects } from "@/lib/content";

const [discover, , , engineer, , deploy] = process;
const featured = projects[0];

export function HomeBelowBannerBento() {
  return (
    <section className="home-bento-pattern relative z-10 bg-background pb-16 md:pb-24">
      <div className="glass-strip border-b border-[var(--glass-border)]">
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
      </div>

      <SiteContainer className="pt-10 md:pt-14">
        <div className="relative">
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
              <BentoMotionClip variant="sphere" className="bento-pattern-orb-motion" />
            </Reveal>

            <Reveal delay={80} className="bento-pattern-card bento-pattern-card--light relative min-h-[26rem] overflow-hidden p-0 lg:col-span-3">
              <BentoMotionClip variant="panel" className="bento-pattern-visual-motion bento-pattern-visual-motion--top" />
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
              <BentoMotionClip variant="panel" className="bento-pattern-visual-motion mt-6 min-h-[10rem] rounded-2xl" />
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

            {featured?.url ? (
              <BentoLiveSitePreview url={featured.url} name={featured.name} />
            ) : (
              <BentoLiveSitePreview url="https://www.fluxcorporation.in/" name="Flux Corporation" />
            )}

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