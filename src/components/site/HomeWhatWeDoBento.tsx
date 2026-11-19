import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Brain, Cloud, Code2, PenTool, ShoppingBag, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, SectionHead } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { whatWeDo, whyUs } from "@/lib/content";

const serviceIcons = [Brain, Code2, PenTool, ShoppingBag, Cloud, ShoppingBag] as const;
const topServices = whatWeDo.slice(0, 4);
const [whyA, whyB, whyC, whyD] = whyUs;

function ServiceIsometric({ index }: { index: number }) {
  return <div className={`wwd-iso wwd-iso-${index % 4}`} aria-hidden />;
}

function AvatarOrb({ label }: { label: string }) {
  return (
    <div className="wwd-avatar-orb" aria-hidden>
      <div className="wwd-avatar-ring" />
      <UserRound className="relative z-[1] h-10 w-10 text-primary-foreground/90" strokeWidth={1.5} />
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function HomeWhatWeDoBento() {
  return (
    <SiteContainer as="section" className="what-we-do-bento py-20 md:py-28">
      <SectionHead
        label="What We Do"
        italic="Technology"
        title="Built Around Your Ambition."
        text="We help businesses identify opportunities, develop digital strategies and build technology that creates measurable value."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {topServices.map((w, i) => {
          const Icon = serviceIcons[i] ?? Brain;
          return (
            <Reveal key={w.t} delay={i * 70}>
              <Link
                to="/services/$slug"
                params={{ slug: w.slug }}
                className={`wwd-service-card group flex min-h-[15.5rem] flex-col justify-between p-5 md:p-6 ${i === 1 ? "wwd-service-card--active" : ""}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <ServiceIsometric index={i} />
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-primary-foreground/90 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div>
                  <Icon className="mb-2 h-4 w-4 text-primary-foreground/70" />
                  <h3 className="text-base font-semibold leading-snug text-primary-foreground md:text-lg">{w.t}</h3>
                  <span className="label-mono mt-4 inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.58rem] text-primary-foreground/75">
                    Explore service
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <Reveal className="wwd-glass-panel lg:col-span-5" delay={80}>
          <div className="flex h-full flex-col gap-6 md:flex-row md:items-end">
            <div className="wwd-speech-bubble max-w-sm flex-1">
              <p className="label-mono text-primary-foreground/60">Partner insight</p>
              <h3 className="mt-3 text-xl font-semibold text-primary-foreground">{whyA[0]}</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">{whyA[1]}</p>
            </div>
            <AvatarOrb label="Engineering lead" />
          </div>
        </Reveal>

        {[whyB, whyC].map(([title, text], i) => (
          <Reveal key={title} className="wwd-glass-panel lg:col-span-3" delay={120 + i * 40}>
            <div className="flex h-full flex-col gap-5 sm:flex-row sm:items-center">
              <AvatarOrb label={title} />
              <div>
                <h3 className="text-base font-semibold text-primary-foreground">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-primary-foreground/72">{text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <Reveal className="wwd-glass-panel relative lg:col-span-7" delay={160}>
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="max-w-md flex-1">
              <h3 className="text-2xl font-semibold text-primary-foreground">{whyD[0]}</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">{whyD[1]}</p>
              <Button asChild variant="glass" size="sm" className="label-mono mt-6 rounded-full border-white/20 bg-white/5 text-primary-foreground hover:bg-white/10">
                <Link to="/services">
                  View services <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="wwd-avatar-orb wwd-avatar-orb--overlap shrink-0">
              <div className="wwd-avatar-ring" />
              <UserRound className="relative z-[1] h-12 w-12 text-primary-foreground/90" strokeWidth={1.5} />
            </div>
          </div>
        </Reveal>

        <Reveal className="wwd-contact-card lg:col-span-5" delay={200}>
          <h3 className="text-lg font-semibold text-foreground">Contact Form</h3>
          <p className="mt-2 text-sm text-muted-foreground">Tell us what you want to build — we&apos;ll respond with a clear next step.</p>
          <div className="mt-6 space-y-3">
            <div className="wwd-contact-field">Project brief</div>
            <div className="wwd-contact-field">Your email</div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Button asChild className="label-mono rounded-full">
              <Link to="/contact">
                Get in touch <ArrowRight />
              </Link>
            </Button>
            <div className="flex gap-2">
              {["Li", "Gh", "X", "In"].map((s) => (
                <span key={s} className="grid h-9 w-9 place-items-center rounded-full bg-primary text-[0.65rem] font-semibold text-primary-foreground">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </SiteContainer>
  );
}