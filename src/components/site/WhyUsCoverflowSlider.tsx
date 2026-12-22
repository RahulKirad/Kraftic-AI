import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { whyUs } from "@/lib/content";
import { cn } from "@/lib/utils";

const WHY_US_VISUALS: readonly { src: string; kind: "image" | "video" }[] = [
  { src: "/why-us-home/end-to-end.mp4?v=2", kind: "video" },
  { src: "/why-us-home/ai-first.mp4?v=2", kind: "video" },
  { src: "/why-us-home/custom-built.mp4?v=2", kind: "video" },
  { src: "/why-us-home/modern-tech.mp4?v=2", kind: "video" },
  { src: "/why-us-home/business-engineering.mp4?v=2", kind: "video" },
  { src: "/why-us-home/scalable-architecture.mp4?v=2", kind: "video" },
];

const SWIPE_THRESHOLD = 42;
const AUTOPLAY_MS = 5000;

function getSignedOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

function CoverCardVideo({
  src,
  isCenter,
  shouldLoad,
  inView,
}: {
  src: string;
  isCenter: boolean;
  shouldLoad: boolean;
  inView: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (isCenter && inView && shouldLoad) {
      video.currentTime = 0;
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isCenter, inView, shouldLoad]);

  return (
    <video
      ref={ref}
      loop
      muted
      playsInline
      preload={shouldLoad ? "metadata" : "none"}
      aria-hidden="true"
      src={shouldLoad ? src : undefined}
      className={cn(
        "absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700",
        isCenter ? "scale-105" : "scale-100 brightness-75",
      )}
    />
  );
}

export function WhyUsCoverflowSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [hasApproached, setHasApproached] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const total = whyUs.length;

  const goPrev = useCallback(() => setActive((cur) => (cur - 1 + total) % total), [total]);
  const goNext = useCallback(() => setActive((cur) => (cur + 1) % total), [total]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const loadIo = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasApproached(true);
          loadIo.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );

    const viewIo = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.15 },
    );

    loadIo.observe(el);
    viewIo.observe(el);
    return () => {
      loadIo.disconnect();
      viewIo.disconnect();
    };
  }, []);

  useEffect(() => {
    if (paused || !inView) return undefined;
    const id = window.setInterval(() => {
      setActive((cur) => (cur + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, inView, total]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    swipeStart.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!swipeStart.current) return;
    const dx = e.clientX - swipeStart.current.x;
    const dy = e.clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dy) > Math.abs(dx)) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  return (
    <div
      ref={containerRef}
      className="relative mt-8 select-none sm:mt-10 lg:mt-12"
      role="region"
      aria-roledescription="carousel"
      aria-label="Why KRAFTIC-AI highlights"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        swipeStart.current = null;
      }}
    >
      {/* 3D Coverflow Stage */}
      <div className="relative flex h-[365px] w-full items-center justify-center overflow-hidden sm:h-[455px] lg:h-[630px]">
        {/* Left Arrow */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="frost-rail-btn absolute left-1 z-40 border border-border/80 bg-background/85 backdrop-blur-md hover:border-accent hover:text-accent sm:left-3 lg:left-4"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* Perspective Cards */}
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
        >
          {whyUs.map(([title, desc], i) => {
            const offset = getSignedOffset(i, active, total);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = abs <= 2;

            let style: CSSProperties;
            if (isCenter) {
              style = {
                transform: "translateX(0%) scale(1) rotateY(0deg)",
                zIndex: 30,
                opacity: 1,
              };
            } else if (abs === 1) {
              style = {
                transform: `translateX(${offset * 56}%) scale(0.84) rotateY(${-offset * 18}deg)`,
                zIndex: 20,
                opacity: 0.85,
              };
            } else if (abs === 2) {
              style = {
                transform: `translateX(${offset * 48}%) scale(0.68) rotateY(${-offset * 14}deg)`,
                zIndex: 10,
                opacity: 0.52,
              };
            } else {
              style = {
                transform: `translateX(${offset > 0 ? 110 : -110}%) scale(0.55) rotateY(0deg)`,
                zIndex: 0,
                opacity: 0,
                pointerEvents: "none",
              };
            }

            const visual = WHY_US_VISUALS[i] ?? WHY_US_VISUALS[0]!;

            return (
              <article
                key={title}
                onClick={() => {
                  if (!isCenter) setActive(i);
                }}
                aria-hidden={!isVisible}
                style={style}
                className={cn(
                  "absolute flex h-[335px] w-[225px] flex-col justify-between overflow-hidden rounded-2xl border bg-[#060d15] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[420px] sm:w-[295px] sm:rounded-3xl lg:h-[590px] lg:w-[430px]",
                  isCenter
                    ? "border-accent/70 shadow-[0_24px_60px_-14px_color-mix(in_oklab,var(--glow)_55%,transparent)]"
                    : "cursor-pointer border-border/60 hover:border-accent/45",
                  abs === 2 && "hidden sm:flex",
                )}
              >
                {/* Full-bleed background visual (video plays only when centered) */}
                {visual.kind === "video" ? (
                  <CoverCardVideo
                    src={visual.src}
                    isCenter={isCenter}
                    shouldLoad={hasApproached}
                    inView={inView}
                  />
                ) : (
                  <img
                    src={visual.src}
                    alt={title}
                    loading="lazy"
                    draggable={false}
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700",
                      isCenter ? "scale-105" : "scale-100 brightness-75",
                    )}
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-white/6 to-white/4"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050c14]/90 via-[#050c14]/25 to-transparent"
                />

                {/* Top pill badge */}
                <div className="relative z-10 flex items-center justify-between p-3.5 sm:p-4 lg:p-5">
                  <span className="label-mono rounded-full border border-accent/45 bg-[#060d15]/75 px-2.5 py-1 text-[0.6rem] text-accent backdrop-blur-md sm:text-[0.65rem]">
                    0{i + 1} / 0{total}
                  </span>
                  {isCenter && (
                    <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[0.58rem] tracking-wider text-white/90 uppercase backdrop-blur-md">
                      KRAFTIC-AI
                    </span>
                  )}
                </div>

                {/* Bottom copy */}
                <div className="relative z-10 mt-auto p-4 sm:p-5 lg:p-6">
                  <h3 className="font-display text-sm leading-tight text-white uppercase sm:text-base lg:text-xl">
                    {title}
                  </h3>
                  <p
                    className={cn(
                      "mt-1.5 text-[0.7rem] leading-relaxed text-slate-300 transition-opacity duration-300 sm:mt-2 sm:text-xs lg:text-sm",
                      isCenter ? "opacity-100" : "line-clamp-2 opacity-75",
                    )}
                  >
                    {desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="frost-rail-btn absolute right-1 z-40 border border-border/80 bg-background/85 backdrop-blur-md hover:border-accent hover:text-accent sm:right-3 lg:right-4"
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>

      {/* Bottom dot indicators */}
      <div className="mt-4 flex items-center justify-center gap-2" aria-label="Slide indicators">
        {whyUs.map(([title], i) => (
          <button
            key={title}
            type="button"
            aria-label={`Show ${title}`}
            aria-current={i === active ? "true" : undefined}
            onClick={() => setActive(i)}
            className={cn(
              "h-2 rounded-full transition-all",
              i === active
                ? "w-7 bg-accent shadow-[0_0_12px_color-mix(in_oklab,var(--glow)_70%,transparent)]"
                : "w-2 bg-border hover:bg-muted-foreground",
            )}
          />
        ))}
      </div>
    </div>
  );
}
