import { useCallback, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SiteContainer } from "@/components/site/SiteContainer";
import { projects } from "@/lib/content";
import { cn } from "@/lib/utils";

export function HomeFeaturedProjectsStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = projects.length;
  const active = projects[activeIndex] ?? projects[0];

  const goNext = useCallback(() => setActiveIndex((prev) => (prev + 1) % count), [count]);
  const goPrev = useCallback(() => setActiveIndex((prev) => (prev - 1 + count) % count), [count]);

  if (!active) return null;

  return (
    <section className="relative border-y border-border/60 bg-surface/35 py-20 sm:py-28">
      <SiteContainer className="max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label-mono text-accent">Featured Work</p>
            <h2 className="font-display mt-3 text-3xl text-foreground uppercase sm:text-4xl md:text-5xl">
              Projects That <span className="text-accent">Drive Impact</span>
            </h2>
          </div>
          <Link to="/portfolio" className="frost-pill-cta text-xs uppercase tracking-[0.14em]">
            View All Work <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Featured projects">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={i === activeIndex}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all",
                i === activeIndex
                  ? "border-accent bg-accent/15 text-foreground shadow-[0_0_24px_-6px_color-mix(in_oklab,var(--glow)_60%,transparent)]"
                  : "border-border bg-card/40 text-muted-foreground hover:border-accent/40 hover:text-foreground",
              )}
            >
              0{i + 1} · {p.name}
            </button>
          ))}
        </div>

        <div className="frost-card mt-6 grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:p-10">
          <div>
            <p className="label-mono text-accent">{active.kind}</p>
            <h3 className="font-display mt-3 text-3xl text-foreground uppercase sm:text-4xl">
              {active.name}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {active.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {active.focus.slice(0, 4).map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-background/55 px-3 py-1 text-xs text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/portfolio/$slug" params={{ slug: active.slug }} className="frost-pill-cta text-xs">
                Case Study <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="label-mono inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-accent"
              >
                Visit live site <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div>
            <div className="frost-preview-bezel">
              <iframe
                key={active.slug}
                src={active.url}
                title={`${active.name} live preview`}
                className="frost-preview-iframe"
                loading="lazy"
                tabIndex={-1}
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="label-mono text-muted-foreground">
                0{activeIndex + 1} / 0{count} · {active.name}
              </span>
              <div className="flex items-center gap-2">
                <button type="button" onClick={goPrev} aria-label="Previous project" className="frost-rail-btn border border-border">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button type="button" onClick={goNext} aria-label="Next project" className="frost-rail-btn border border-border">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}