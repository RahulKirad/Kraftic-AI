import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Code2,
  Cpu,
  Github,
  Layers,
  Linkedin,
  Mail,
  PenTool,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, SectionHead } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { whatWeDo, whyUs } from "@/lib/content";

const serviceIcons: LucideIcon[] = [Brain, Code2, PenTool, ShoppingBag];
const insightIcons: LucideIcon[] = [Layers, Sparkles, Cpu];
const topServices = whatWeDo.slice(0, 4);
const [whyA, whyB, whyC, whyD] = whyUs;

const socialLinks = [
  { href: "https://www.linkedin.com", label: "LinkedIn", Icon: Linkedin },
  { href: "https://github.com", label: "GitHub", Icon: Github },
  { href: "mailto:hello@kraftic-ai.com", label: "Email", Icon: Mail },
] as const;

function ServiceIsometric({ index }: { index: number }) {
  return <div className={`wwd-iso wwd-iso-${index % 4}`} aria-hidden />;
}

function InsightIcon({ Icon, label }: { Icon: LucideIcon; label: string }) {
  return (
    <div className="wwd-icon-orb shrink-0" aria-hidden>
      <div className="wwd-icon-ring" />
      <Icon className="relative z-[1] h-5 w-5 text-primary-foreground" strokeWidth={1.75} />
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function HomeWhatWeDoBento() {
  return (
    <section className="what-we-do-bento-wrap home-landing-section w-full">
      <SiteContainer as="div" className="what-we-do-bento w-full max-w-[min(100rem,100%)] py-12 sm:py-16 md:py-24">
        <SectionHead
          label="What We Do"
          italic="Technology"
          title="Built Around Your Ambition."
          text="We help businesses identify opportunities, develop digital strategies and build technology that creates measurable value."
        />

        <div className="mt-12 grid w-full gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {topServices.map((w, i) => {
            const Icon = serviceIcons[i] ?? Brain;
            return (
              <Reveal key={w.t} delay={i * 70} className="h-full">
                <Link
                  to="/services/$slug"
                  params={{ slug: w.slug }}
                  className={`wwd-service-card group flex h-full min-h-[16.5rem] flex-col justify-between p-5 md:p-6 ${i === 1 ? "wwd-service-card--active" : ""}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <ServiceIsometric index={i} />
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-primary-foreground/90 transition-colors group-hover:border-primary/50 group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-6">
                    <Icon className="h-5 w-5 text-primary-foreground/80" />
                    <h3 className="mt-3 text-base font-semibold leading-snug text-primary-foreground md:text-lg">{w.t}</h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-primary-foreground/65">{w.d}</p>
                    <span className="label-mono mt-4 inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[0.58rem] text-primary-foreground/80">
                      Explore service
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-4 grid w-full gap-4 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="wwd-glass-panel flex h-full min-h-[15rem] lg:col-span-5" delay={80}>
            <div className="flex w-full flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="wwd-speech-bubble w-full flex-1">
                <p className="label-mono text-primary-foreground/60">Partner insight</p>
                <h3 className="mt-3 text-xl font-semibold text-primary-foreground">{whyA[0]}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">{whyA[1]}</p>
              </div>
              <InsightIcon Icon={insightIcons[0]} label={whyA[0]} />
            </div>
          </Reveal>

          {[whyB, whyC].map(([title, text], i) => (
            <Reveal
              key={title}
              className="wwd-glass-panel flex h-full min-h-[15rem] lg:col-span-3"
              delay={120 + i * 40}
            >
              <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center">
                <InsightIcon Icon={insightIcons[i + 1] ?? Sparkles} label={title} />
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold leading-snug text-primary-foreground">{title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-primary-foreground/72">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid w-full gap-4 lg:grid-cols-2">
          <Reveal className="wwd-glass-panel flex h-full min-h-[16rem]" delay={160}>
            <div className="flex w-full flex-col justify-center">
              <div className="flex items-start gap-4">
                <InsightIcon Icon={Cpu} label={whyD[0]} />
                <div className="min-w-0 flex-1">
                  <h3 className="text-2xl font-semibold text-primary-foreground">{whyD[0]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">{whyD[1]}</p>
                  <Button
                    asChild
                    variant="glass"
                    size="sm"
                    className="label-mono mt-6 rounded-full border-white/20 bg-white/5 text-primary-foreground hover:bg-white/10"
                  >
                    <Link to="/services">
                      View services <ArrowRight />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="wwd-contact-card flex h-full min-h-[16rem] flex-col" delay={200}>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Contact form</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Tell us what you want to build — we&apos;ll respond with a clear next step.
              </p>
            </div>

            <div className="mt-6 flex w-full flex-col gap-3">
              <Link to="/contact" className="wwd-contact-field w-full">
                <span className="text-sm text-foreground/80">Project brief</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
              <Link to="/contact" className="wwd-contact-field w-full">
                <span className="text-sm text-foreground/80">Your email</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            </div>

            <div className="mt-auto flex w-full flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <Button asChild className="label-mono w-full rounded-full sm:w-auto">
                <Link to="/contact">
                  Get in touch <ArrowRight />
                </Link>
              </Button>
              <div className="flex items-center justify-end gap-2 sm:justify-start">
                {socialLinks.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wwd-social-icon"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </SiteContainer>
    </section>
  );
}