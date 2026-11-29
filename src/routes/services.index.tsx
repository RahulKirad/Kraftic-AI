import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { SiteContainer } from "@/components/site/SiteContainer";
import { services } from "@/lib/content";
import { getGroupIcon, getServiceIcon } from "@/lib/service-icons";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services | KRAFTIC-AI" },
      {
        name: "description",
        content:
          "AI development, software engineering, SaaS, UI/UX design, e-commerce and cloud deployment services by KRAFTIC-AI.",
      },
      { property: "og:title", content: "Services | KRAFTIC-AI" },
      {
        property: "og:description",
        content:
          "AI development, software engineering, SaaS, UI/UX design, e-commerce and cloud deployment services by KRAFTIC-AI.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeGroupIndex, setActiveGroupIndex] = useState(0);
  const [showAllGroups, setShowAllGroups] = useState(false);

  const count = services.length;
  const activeService = services[activeIndex] ?? services[0]!;
  const ActiveIcon = getServiceIcon(activeService.slug);
  const totalCapabilities = activeService.groups.reduce((sum, g) => sum + g.items.length, 0);
  const hasMultipleGroups = activeService.groups.length > 1;
  const visibleGroups =
    !hasMultipleGroups || showAllGroups
      ? activeService.groups
      : [activeService.groups[activeGroupIndex] ?? activeService.groups[0]!];

  const selectService = (idx: number) => {
    setActiveIndex(idx);
    setActiveGroupIndex(0);
    setShowAllGroups(false);
  };

  const goPrev = () => selectService((activeIndex - 1 + count) % count);
  const goNext = () => selectService((activeIndex + 1) % count);

  return (
    <>
      <PageHero
        label="Services"
        italic="Intelligence"
        title="Engineered for Production."
        text="Select any practice to explore its architecture, capabilities, and deliverables in one unified view."
      />

      <SiteContainer as="section" className="py-5 sm:py-8 lg:py-14">
        {/* Mobile / tablet compact horizontal service switcher */}
        <div
          className="featured-projects__tabs mb-3 flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:mb-4 lg:hidden"
          role="tablist"
          aria-label="Select a service"
        >
          {services.map((s, i) => {
            const Icon = getServiceIcon(s.slug);
            const isActive = i === activeIndex;
            return (
              <button
                key={s.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectService(i)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[0.58rem] font-medium tracking-wide uppercase transition-all sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[0.68rem]",
                  isActive
                    ? "border-accent bg-accent/15 text-foreground shadow-[0_0_20px_-6px_color-mix(in_oklab,var(--glow)_60%,transparent)]"
                    : "border-border bg-card/45 text-muted-foreground hover:border-accent/40 hover:text-foreground",
                )}
              >
                <Icon className="h-3 w-3 text-accent sm:h-3.5 sm:w-3.5" />
                <span>0{i + 1} · {s.short}</span>
              </button>
            );
          })}
        </div>

        {/* Single-view Master–Detail Workbench */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[290px_minmax(0,1fr)] lg:items-stretch lg:gap-5">
          {/* Desktop Left Rail: all 6 services in one compact column */}
          <nav
            aria-label="Service practices"
            className="hidden flex-col gap-2 lg:flex"
          >
            {services.map((s, i) => {
              const Icon = getServiceIcon(s.slug);
              const isActive = i === activeIndex;
              const capCount = s.groups.reduce((sum, g) => sum + g.items.length, 0);
              return (
                <button
                  key={s.slug}
                  type="button"
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => selectService(i)}
                  className={cn(
                    "group flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left backdrop-blur-md transition-all",
                    isActive
                      ? "border-accent bg-accent/12 shadow-[0_0_28px_-10px_color-mix(in_oklab,var(--glow)_65%,transparent)]"
                      : "border-border/70 bg-card/45 hover:border-accent/45 hover:bg-card/70",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors",
                      isActive
                        ? "border-accent/50 bg-accent text-accent-foreground"
                        : "border-border/80 bg-background/55 text-accent group-hover:border-accent/40",
                    )}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="label-mono text-[0.6rem] text-accent">0{i + 1}</span>
                      <span className="font-mono text-[0.6rem] text-muted-foreground">
                        {capCount} items
                      </span>
                    </div>
                    <p className="font-display mt-0.5 truncate text-xs text-foreground uppercase">
                      {s.short}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Right Main Stage: complete detailed view of the selected service */}
          <article
            key={activeService.slug}
            aria-live="polite"
            className="frost-card relative flex flex-col justify-between overflow-hidden p-3.5 sm:p-5 lg:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
            />

            <div className="relative z-10">
              {/* Top header */}
              <div className="flex flex-wrap items-start justify-between gap-2.5 border-b border-border/60 pb-3 sm:gap-3 sm:pb-4 lg:pb-5">
                <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/40 bg-accent/12 text-accent shadow-[0_0_24px_-8px_color-mix(in_oklab,var(--glow)_65%,transparent)] sm:h-10 sm:w-10 sm:rounded-xl lg:h-12 lg:w-12 lg:rounded-2xl">
                    <ActiveIcon className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="label-mono text-[0.55rem] text-accent sm:text-[0.62rem] lg:text-[0.68rem]">
                        0{activeIndex + 1} / 0{count} · {activeService.short}
                      </span>
                      <span className="rounded-full border border-border/80 bg-background/50 px-1.5 py-0.5 font-mono text-[0.52rem] text-muted-foreground sm:px-2 sm:text-[0.6rem] lg:text-[0.65rem]">
                        {totalCapabilities} capabilities
                      </span>
                    </div>
                    <h2 className="font-display mt-0.5 text-base leading-tight text-foreground uppercase sm:mt-1 sm:text-xl lg:text-3xl">
                      {activeService.title}
                    </h2>
                  </div>
                </div>

                <Link
                  to="/services/$slug"
                  params={{ slug: activeService.slug }}
                  className="frost-pill-cta hidden px-3.5 py-1 text-[0.64rem] sm:inline-flex lg:px-4 lg:py-1.5 lg:text-xs"
                >
                  Full Blueprint <ArrowUpRight className="h-3 w-3 lg:h-3.5 lg:w-3.5" />
                </Link>
              </div>

              {/* Headline + description */}
              <div className="mt-3 lg:mt-4">
                <p className="font-display text-[0.68rem] tracking-wide text-accent/95 uppercase sm:text-xs lg:text-sm">
                  {activeService.headline}
                </p>
                <p className="mt-1 max-w-3xl text-[0.7rem] leading-snug text-muted-foreground sm:text-xs sm:leading-relaxed lg:mt-1.5 lg:text-sm">
                  {activeService.intro}
                </p>
              </div>

              {/* Capability group switcher (when multiple practice groups exist) */}
              {hasMultipleGroups && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 lg:mt-4">
                  <div
                    className="flex flex-wrap gap-1 sm:gap-1.5"
                    role="tablist"
                    aria-label={`${activeService.title} practice areas`}
                  >
                    {activeService.groups.map((g, gi) => {
                      const GroupIcon = getGroupIcon(g.name, activeService.slug);
                      const isTabActive = !showAllGroups && gi === activeGroupIndex;
                      return (
                        <button
                          key={g.name}
                          type="button"
                          role="tab"
                          aria-selected={isTabActive}
                          onClick={() => {
                            setShowAllGroups(false);
                            setActiveGroupIndex(gi);
                          }}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.58rem] font-medium transition-all sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-[0.68rem] lg:px-3 lg:text-xs",
                            isTabActive
                              ? "border-accent bg-accent/15 text-foreground"
                              : "border-border/80 bg-background/45 text-muted-foreground hover:border-accent/45 hover:text-foreground",
                          )}
                        >
                          <GroupIcon className="h-2.5 w-2.5 shrink-0 text-accent sm:h-3 sm:w-3" />
                          <span>{g.name}</span>
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAllGroups((v) => !v)}
                    className="label-mono inline-flex items-center gap-1 text-[0.55rem] text-accent transition-opacity hover:opacity-80 sm:text-[0.62rem] lg:text-[0.68rem]"
                  >
                    <Layers className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    {showAllGroups ? "Single group" : `Show all (${activeService.groups.length})`}
                  </button>
                </div>
              )}

              {/* Active capability group panel(s) */}
              <div className="mt-3 space-y-2.5 lg:mt-4 lg:space-y-3">
                {visibleGroups.map((group) => {
                  const GroupIcon = getGroupIcon(group.name, activeService.slug);
                  return (
                    <div
                      key={group.name}
                      className="rounded-xl border border-border/60 bg-background/40 p-2.5 backdrop-blur-sm sm:p-3.5 lg:rounded-2xl lg:p-4"
                    >
                      <div className="flex items-start gap-2 sm:gap-2.5">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-accent/25 bg-accent/10 text-accent sm:h-7 sm:w-7 sm:rounded-lg">
                          <GroupIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-[0.68rem] tracking-wide text-foreground uppercase sm:text-xs lg:text-sm">
                            {group.name}
                          </h3>
                          {group.text && (
                            <p className="mt-0.5 text-[0.64rem] leading-snug text-muted-foreground sm:text-[0.7rem] lg:text-xs lg:leading-relaxed">
                              {group.text}
                            </p>
                          )}
                        </div>
                      </div>

                      <ul className="mt-2.5 grid grid-cols-2 gap-1.5 sm:gap-2 lg:mt-3 lg:grid-cols-3">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-1.5 rounded-lg border border-border/50 bg-card/45 px-2 py-1 text-[0.62rem] text-foreground/90 transition-colors hover:border-accent/40 sm:gap-2 sm:px-2.5 sm:py-1.5 sm:text-[0.7rem] lg:text-xs"
                          >
                            <CheckCircle2 className="h-3 w-3 shrink-0 text-accent sm:h-3.5 sm:w-3.5" />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom bar: actions + prev/next service navigation */}
            <div className="relative z-10 mt-3.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-border/60 pt-3 lg:mt-5 lg:gap-3 lg:pt-4">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  to="/contact"
                  className="frost-pill-cta inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[0.62rem] sm:px-4 sm:text-[0.68rem] lg:px-5 lg:py-2 lg:text-xs"
                >
                  Start a Project <ArrowRight className="h-3 w-3 lg:h-3.5 lg:w-3.5" />
                </Link>
                <Link
                  to="/services/$slug"
                  params={{ slug: activeService.slug }}
                  className="label-mono inline-flex items-center gap-1 text-[0.58rem] text-muted-foreground transition-colors hover:text-accent sm:hidden"
                >
                  Full Blueprint <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="flex items-center gap-2">
                <span className="label-mono hidden text-[0.65rem] text-muted-foreground sm:inline">
                  0{activeIndex + 1} / 0{count}
                </span>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous service"
                  className="frost-rail-btn border border-border"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next service"
                  className="frost-rail-btn border border-border"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </SiteContainer>
    </>
  );
}
