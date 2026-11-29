import { useCallback, useState, type KeyboardEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { SiteContainer } from "@/components/site/SiteContainer";
import { projects } from "@/lib/content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Our Work | KRAFTIC-AI Portfolio" },
      {
        name: "description",
        content: "Real solutions, real applications, real engineering: digital products KRAFTIC-AI has worked on.",
      },
      { property: "og:title", content: "Our Work | KRAFTIC-AI Portfolio" },
      {
        property: "og:description",
        content: "Real solutions, real applications, real engineering: digital products KRAFTIC-AI has worked on.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = projects.length;
  const active = projects[activeIndex] ?? projects[0];

  const goPrev = useCallback(() => setActiveIndex((prev) => (prev - 1 + count) % count), [count]);
  const goNext = useCallback(() => setActiveIndex((prev) => (prev + 1) % count), [count]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  if (!active) return null;

  return (
    <>
      <PageHero
        label="Featured Projects"
        italic="Real Solutions."
        title="Real Applications. Real Engineering."
        text="We believe the best way to demonstrate our capabilities is through the digital products and applications we have worked on."
      />

      <SiteContainer as="section" className="max-w-7xl py-10 sm:py-14 lg:py-20">
        <div
          className="relative"
          role="region"
          aria-roledescription="carousel"
          aria-label="Project showcase"
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          {/* Top slide selector pills + arrow controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="featured-projects__tabs flex flex-nowrap gap-1.5 overflow-x-auto sm:gap-2"
              role="tablist"
              aria-label="Select project slide"
            >
              {projects.map((p, i) => {
                const isActive = i === activeIndex;
                return (
                  <button
                    key={p.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(i)}
                    className={cn(
                      "shrink-0 rounded-full border px-3 py-1.5 text-[0.65rem] font-medium tracking-wide uppercase transition-all sm:px-4 sm:py-2 sm:text-xs",
                      isActive
                        ? "border-accent bg-accent/15 text-foreground shadow-[0_0_24px_-6px_color-mix(in_oklab,var(--glow)_60%,transparent)]"
                        : "border-border bg-card/45 text-muted-foreground hover:border-accent/40 hover:text-foreground",
                    )}
                  >
                    0{i + 1} · {p.name}
                  </button>
                );
              })}
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <span className="label-mono text-xs text-muted-foreground">
                0{activeIndex + 1} / 0{count}
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="frost-rail-btn border border-border hover:border-accent hover:text-accent"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="frost-rail-btn border border-border hover:border-accent hover:text-accent"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Slide stage with spaced side arrows on desktop */}
          <div className="mt-4 sm:mt-6 xl:grid xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:items-center xl:gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project slide"
              className="frost-rail-btn hidden shrink-0 border border-border/80 bg-background/80 backdrop-blur-md hover:border-accent hover:text-accent xl:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <article
              key={active.slug}
              aria-live="polite"
              className="frost-card grid min-h-[380px] grid-cols-1 items-center gap-5 px-5 py-7 sm:min-h-[460px] sm:gap-7 sm:px-8 sm:py-10 lg:min-h-[560px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-10 lg:px-12 lg:py-16"
            >
              <div className="min-w-0">
                <p className="label-mono text-[0.6rem] leading-snug tracking-[0.08em] text-accent sm:text-[0.65rem] lg:text-[0.7rem] lg:tracking-[0.14em]">
                  0{activeIndex + 1} · {active.kind}
                </p>
                <h2 className="font-display mt-1.5 text-xl leading-tight text-foreground uppercase sm:text-2xl lg:mt-3 lg:text-4xl">
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: active.slug }}
                    className="transition-colors hover:text-accent"
                  >
                    {active.name}
                  </Link>
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm lg:mt-4 lg:text-base">
                  {active.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5 lg:mt-6 lg:gap-2">
                  {active.focus.map((f) => (
                    <li
                      key={f}
                      className="rounded-full border border-border bg-background/55 px-2.5 py-0.5 text-[0.62rem] text-muted-foreground sm:px-3 sm:py-1 sm:text-[0.7rem] lg:text-xs"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap items-center gap-3 lg:mt-8 lg:gap-4">
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: active.slug }}
                    className="frost-pill-cta px-4 py-1.5 text-[0.65rem] lg:px-6 lg:py-2.5 lg:text-xs"
                  >
                    Case Study <ArrowUpRight className="h-3 w-3 lg:h-3.5 lg:w-3.5" />
                  </Link>
                  <a
                    href={active.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label-mono inline-flex items-center gap-1 text-[0.6rem] text-muted-foreground transition-colors hover:text-accent lg:gap-1.5 lg:text-[0.7rem]"
                  >
                    Visit live site <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="min-w-0">
                <div className="frost-preview-bezel" aria-label={`Live preview of ${active.name}`}>
                  <iframe
                    key={active.slug}
                    src={active.url}
                    title={`${active.name} live preview`}
                    className="frost-preview-iframe"
                    loading="lazy"
                    tabIndex={-1}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 lg:mt-3">
                  <span className="label-mono min-w-0 truncate text-[0.58rem] text-muted-foreground lg:text-[0.7rem]">
                    {active.url.replace(/^https?:\/\//, "")}
                  </span>
                  <a
                    href={active.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label-mono inline-flex shrink-0 items-center gap-1 text-[0.58rem] text-accent transition-opacity hover:opacity-80 lg:text-[0.7rem]"
                  >
                    Open <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next project slide"
              className="frost-rail-btn hidden shrink-0 border border-border/80 bg-background/80 backdrop-blur-md hover:border-accent hover:text-accent xl:inline-flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom slide controls: Prev arrow + slide dots + Next arrow */}
          <div className="mt-4 flex items-center justify-between gap-3 sm:mt-5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/45 px-3.5 py-1.5 font-mono text-[0.65rem] tracking-wider text-foreground uppercase transition-colors hover:border-accent hover:text-accent sm:px-4 sm:py-2 sm:text-xs"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Prev
            </button>

            <div className="flex items-center gap-2" aria-label="Slide indicators">
              {projects.map((p, i) => (
                <button
                  key={p.slug}
                  type="button"
                  aria-label={`Go to ${p.name}`}
                  aria-current={i === activeIndex ? "true" : undefined}
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === activeIndex
                      ? "w-7 bg-accent shadow-[0_0_12px_color-mix(in_oklab,var(--glow)_70%,transparent)]"
                      : "w-2 bg-border hover:bg-muted-foreground",
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next project"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/45 px-3.5 py-1.5 font-mono text-[0.65rem] tracking-wider text-foreground uppercase transition-colors hover:border-accent hover:text-accent sm:px-4 sm:py-2 sm:text-xs"
            >
              Next <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </SiteContainer>
    </>
  );
}
