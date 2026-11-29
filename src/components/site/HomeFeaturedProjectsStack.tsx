import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SiteContainer } from "@/components/site/SiteContainer";
import { projects } from "@/lib/content";
import { cn } from "@/lib/utils";

export function HomeFeaturedProjectsStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadPreview, setLoadPreview] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const count = projects.length;
  const active = projects[activeIndex] ?? projects[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setLoadPreview(true);
          io.disconnect();
        }
      },
      { rootMargin: "350px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const goNext = useCallback(() => setActiveIndex((prev) => (prev + 1) % count), [count]);
  const goPrev = useCallback(() => setActiveIndex((prev) => (prev - 1 + count) % count), [count]);

  if (!active) return null;

  return (
    <section ref={sectionRef} className="featured-projects relative border-y border-border/60 bg-surface/35 py-12 sm:py-16 lg:py-28">
      <SiteContainer className="max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-3 lg:gap-6">
          <div>
            <p className="label-mono text-[0.62rem] text-accent lg:text-[0.7rem]">Featured Work</p>
            <h2 className="font-display mt-2 text-xl leading-tight text-foreground uppercase sm:text-2xl lg:mt-3 lg:text-5xl">
              Projects That <span className="text-accent">Drive Impact</span>
            </h2>
          </div>
          <Link to="/portfolio" className="frost-pill-cta text-[0.65rem] uppercase tracking-[0.12em] lg:text-xs lg:tracking-[0.14em]">
            View All Work <ArrowUpRight className="h-3 w-3 lg:h-3.5 lg:w-3.5" />
          </Link>
        </div>

        <div className="featured-projects__tabs mt-5 flex flex-nowrap gap-2 overflow-x-auto lg:mt-10" role="tablist" aria-label="Featured projects">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={i === activeIndex}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "shrink-0 rounded-full border px-2.5 py-1 text-[0.62rem] font-medium tracking-wide uppercase transition-all lg:px-4 lg:py-2 lg:text-xs lg:tracking-wider",
                i === activeIndex
                  ? "border-accent bg-accent/15 text-foreground shadow-[0_0_24px_-6px_color-mix(in_oklab,var(--glow)_60%,transparent)]"
                  : "border-border bg-card/40 text-muted-foreground hover:border-accent/40 hover:text-foreground",
              )}
            >
              0{i + 1} · {p.name}
            </button>
          ))}
        </div>

        <div className="frost-card mt-4 grid grid-cols-1 items-start gap-3 p-3 sm:gap-5 sm:p-5 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-8 lg:p-10">
          <div className="min-w-0">
            <p className="label-mono text-[0.58rem] leading-snug tracking-[0.08em] text-accent lg:text-[0.7rem] lg:tracking-[0.14em]">{active.kind}</p>
            <h3 className="font-display mt-1.5 text-base leading-tight text-foreground uppercase sm:text-xl lg:mt-3 lg:text-4xl">
              {active.name}
            </h3>
            <p className="mt-2 text-[0.68rem] leading-snug text-muted-foreground sm:text-sm lg:mt-4 lg:text-base lg:leading-relaxed">
              {active.description}
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-1 lg:mt-6 lg:flex lg:flex-wrap lg:gap-2">
              {active.focus.slice(0, 4).map((item) => (
                <li
                  key={item}
                  className="min-w-0 truncate rounded-full border border-border bg-background/55 px-1.5 py-0.5 text-[0.55rem] leading-none text-muted-foreground lg:overflow-visible lg:px-3 lg:py-1 lg:text-xs lg:whitespace-normal lg:text-clip"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap items-center gap-2 lg:mt-8 lg:gap-4">
              <Link to="/portfolio/$slug" params={{ slug: active.slug }} className="frost-pill-cta text-[0.62rem] lg:text-xs">
                Case Study <ArrowUpRight className="h-3 w-3 lg:h-3.5 lg:w-3.5" />
              </Link>
              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="label-mono inline-flex items-center gap-1 text-[0.58rem] text-muted-foreground transition-colors hover:text-accent lg:gap-1.5 lg:text-[0.7rem]"
              >
                Visit live site <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <div className="frost-preview-bezel">
              {loadPreview && (
                <iframe
                  key={active.slug}
                  src={active.url}
                  title={`${active.name} live preview`}
                  className="frost-preview-iframe"
                  loading="lazy"
                  tabIndex={-1}
                />
              )}
            </div>
            <div className="mt-2 flex items-center justify-between gap-1 lg:mt-4">
              <span className="label-mono min-w-0 truncate text-[0.55rem] text-muted-foreground lg:text-[0.7rem]">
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