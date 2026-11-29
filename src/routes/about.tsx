import { useCallback, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Brain,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Eye,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { SiteContainer } from "@/components/site/SiteContainer";
import { faqs, values, whyUs } from "@/lib/content";
import { cn } from "@/lib/utils";

const WHY_US_IMAGES = [
  "/why-us/end-to-end.jpg",
  "/why-us/ai-first.jpg",
  "/why-us/custom-built.jpg",
  "/why-us/modern-tech.jpg",
  "/why-us/business-engineering.jpg",
  "/why-us/scalable-architecture.jpg",
] as const;

const VALUE_VISUALS = [
  { img: "/values/innovation.jpg", Icon: Sparkles },
  { img: "/values/engineering.jpg", Icon: Cpu },
  { img: "/values/intelligence.jpg", Icon: Brain },
  { img: "/values/transparency.jpg", Icon: Eye },
  { img: "/values/ownership.jpg", Icon: ShieldCheck },
  { img: "/values/evolution.jpg", Icon: TrendingUp },
] as const;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | KRAFTIC-AI" },
      { name: "description", content: "About KRAFTIC-AI — engineering intelligence from discovery through deployment." },
    ],
  }),
  component: AboutPage,
});

function WhyUsSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const scrollToIndex = useCallback((idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = (idx + whyUs.length) % whyUs.length;
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    }
    setActiveSlide(clamped);
  }, []);

  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.children[0] as HTMLElement | undefined;
    if (!firstCard) return;
    const gap = Number.parseFloat(getComputedStyle(el).columnGap || getComputedStyle(el).gap) || 16;
    const step = firstCard.getBoundingClientRect().width + gap;
    if (step > 0) {
      const idx = Math.round(el.scrollLeft / step);
      setActiveSlide(Math.max(0, Math.min(whyUs.length - 1, idx)));
    }
  }, []);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label-mono text-[0.62rem] text-accent sm:text-xs">Why KRAFTIC-AI</p>
          <h2 className="font-display mt-1 text-xl text-foreground uppercase sm:text-2xl">
            Why work with us
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <span className="label-mono text-[0.65rem] text-muted-foreground sm:text-xs">
            0{activeSlide + 1} / 0{whyUs.length}
          </span>
          <button
            type="button"
            onClick={() => scrollToIndex(activeSlide - 1)}
            aria-label="Previous card"
            className="frost-rail-btn border border-border hover:border-accent hover:text-accent"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeSlide + 1)}
            aria-label="Next card"
            className="frost-rail-btn border border-border hover:border-accent hover:text-accent"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="featured-projects__tabs mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:mt-8"
      >
        {whyUs.map(([title, desc], i) => (
          <article
            key={title}
            className="frost-card group flex w-[82%] shrink-0 snap-start flex-col overflow-hidden sm:w-[46%] lg:w-[calc((100%-2rem)/3)]"
          >
            <div className="relative aspect-video w-full overflow-hidden border-b border-border/60 bg-background/80">
              <img
                src={WHY_US_IMAGES[i] ?? WHY_US_IMAGES[0]}
                alt={title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"
              />
              <span className="label-mono absolute top-3 left-3 rounded-full border border-accent/40 bg-background/75 px-2.5 py-0.5 text-[0.62rem] text-accent backdrop-blur-md">
                0{i + 1}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <h3 className="font-display text-sm leading-snug text-foreground uppercase sm:text-base">
                {title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {desc}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Slide indicator dots */}
      <div className="mt-4 flex items-center justify-center gap-2" aria-label="Why work with us slides">
        {whyUs.map(([title], i) => (
          <button
            key={title}
            type="button"
            aria-label={`Go to ${title}`}
            aria-current={i === activeSlide ? "true" : undefined}
            onClick={() => scrollToIndex(i)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === activeSlide
                ? "w-7 bg-accent shadow-[0_0_12px_color-mix(in_oklab,var(--glow)_70%,transparent)]"
                : "w-2 bg-border hover:bg-muted-foreground",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <PageHero
        label="About"
        italic="KRAFTIC-AI"
        title="Engineering Intelligence, End to End."
        text="We partner with startups and enterprises to design, build and deploy AI-powered software with craftsmanship and clarity."
      />
      <SiteContainer as="section" className="space-y-14 py-12 sm:space-y-16 sm:py-16 lg:py-24">
        <WhyUsSlider />

        <div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label-mono text-[0.62rem] text-accent sm:text-xs">Core Principles</p>
              <h2 className="font-display mt-1 text-xl text-foreground uppercase sm:text-2xl">
                Values
              </h2>
            </div>
            <span className="label-mono text-[0.62rem] text-muted-foreground sm:text-xs">
              0{values.length} Pillars
            </span>
          </div>

          {/* Asymmetric bento pattern: 2x2 left + 2 tall portrait cards right (md+/desktop); 2x2 + 2 tall below on mobile */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3.5 md:grid-cols-4 md:grid-rows-2 lg:gap-4">
            {values.map(([title, desc], i) => {
              const visual = VALUE_VISUALS[i] ?? VALUE_VISUALS[0];
              const Icon = visual.Icon;
              const isTall = i >= 4;
              const placementClass =
                i === 0
                  ? "md:col-start-1 md:row-start-1"
                  : i === 1
                    ? "md:col-start-2 md:row-start-1"
                    : i === 2
                      ? "md:col-start-1 md:row-start-2"
                      : i === 3
                        ? "md:col-start-2 md:row-start-2"
                        : i === 4
                          ? "md:col-start-3 md:row-start-1 md:row-span-2"
                          : "md:col-start-4 md:row-start-1 md:row-span-2";

              return (
                <article
                  key={title}
                  className={cn(
                    "frost-card group relative flex flex-col justify-between overflow-hidden border-border/70 bg-[#060d15]",
                    isTall
                      ? "min-h-[245px] sm:min-h-[280px] md:min-h-[430px] lg:min-h-[470px]"
                      : "min-h-[175px] sm:min-h-[205px] md:min-h-[208px] lg:min-h-[227px]",
                    placementClass,
                  )}
                >
                  <img
                    src={visual.img}
                    alt={title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050c14]/95 via-[#050c14]/45 to-[#050c14]/15"
                  />

                  {/* Top badge row */}
                  <div className="relative z-10 flex items-center justify-between p-3 sm:p-4">
                    <span className="label-mono rounded-full border border-accent/40 bg-[#060d15]/75 px-2 py-0.5 text-[0.58rem] text-accent backdrop-blur-md sm:px-2.5 sm:text-[0.65rem]">
                      0{i + 1}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-[#060d15]/70 text-accent backdrop-blur-md transition-colors group-hover:border-accent/70 sm:h-8 sm:w-8">
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.8} />
                    </span>
                  </div>

                  {/* Bottom overlaid copy */}
                  <div className="relative z-10 mt-auto p-3 pt-6 sm:p-4 lg:p-5">
                    <h3 className="font-display text-xs leading-tight text-white uppercase sm:text-sm lg:text-base">
                      {title}
                    </h3>
                    <p
                      className={cn(
                        "mt-1 text-[0.68rem] leading-snug text-slate-300 sm:mt-1.5 sm:text-xs sm:leading-relaxed",
                        !isTall && "line-clamp-3",
                      )}
                    >
                      {desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="label-mono text-[0.62rem] text-accent sm:text-xs">Common Questions</p>
              <h2 className="font-display mt-1 text-xl text-foreground uppercase sm:text-2xl">FAQ</h2>
            </div>
            <span className="label-mono text-[0.62rem] text-muted-foreground sm:text-xs">
              {faqs.length} Topics
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 items-start gap-2.5 sm:mt-6 md:grid-cols-2 md:gap-3">
            {faqs.map(([q, a], i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={q}
                  className={cn(
                    "frost-card overflow-hidden transition-colors",
                    isOpen && "border-accent/55",
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq((cur) => (cur === i ? null : i))}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left sm:px-5 sm:py-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="label-mono shrink-0 text-[0.62rem] text-accent">
                        0{i + 1}
                      </span>
                      <span className="font-display text-xs leading-snug text-foreground uppercase sm:text-[0.82rem]">
                        {q}
                      </span>
                    </div>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                        isOpen && "rotate-180 text-accent",
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border/50 px-4 pt-2.5 pb-3.5 sm:px-5 sm:pb-4">
                      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <Link to="/contact" className="frost-pill-cta inline-flex">
          Start a conversation
        </Link>
      </SiteContainer>
    </>
  );
}
