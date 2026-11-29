import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Brain, Cpu } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_BANNER_VIDEO_SRC, HERO_BRAIN_VIDEO_SRC } from "@/lib/brand";
import { cn } from "@/lib/utils";

type HeroSlide = {
  id: string;
  videoSrc: string;
  videoPosition: string;
  badgeIcon: typeof Cpu;
  badgeLabel: string;
  titleMain: string;
  titleAccent: string;
  lead: string;
  sub: string;
  chips: readonly string[];
  stats: readonly { value: string; label: string }[];
  primaryCta: { to: string; label: string };
  secondaryCta: { to: string; label: string };
  signal: string;
};

const heroSlides: HeroSlide[] = [
  {
    id: "edge-cloud",
    videoSrc: HERO_BANNER_VIDEO_SRC,
    videoPosition: "72% center",
    badgeIcon: Cpu,
    badgeLabel: "AI Software · Edge to Cloud",
    titleMain: "KRAFTIC",
    titleAccent: "AI",
    lead: "Kraftic AI architects intelligent platforms — custom models, agent workflows, and production-grade APIs — engineered for latency, security, and scale from day one.",
    sub: "We fuse research-grade AI with full-stack delivery: inference pipelines, observability, and cloud-native deployment on AWS, GCP, and Kubernetes.",
    chips: ["Generative AI", "LLM Orchestration", "RAG & Agents", "MLOps", "Cloud-Native", "Full-Stack"],
    stats: [
      { value: "50+", label: "Engineering capabilities" },
      { value: "7-Step", label: "Delivery framework" },
      { value: "24/7", label: "Production-ready ops" },
    ],
    primaryCta: { to: "/contact", label: "Start a Project" },
    secondaryCta: { to: "/portfolio", label: "Explore Work" },
    signal: "model.train() → deploy.k8s() → monitor.otlp() · Ship intelligence, not prototypes.",
  },
  {
    id: "neural-core",
    videoSrc: HERO_BRAIN_VIDEO_SRC,
    videoPosition: "68% center",
    badgeIcon: Brain,
    badgeLabel: "Neural Systems · Cognitive Engineering",
    titleMain: "COGNITIVE",
    titleAccent: "INTELLIGENCE",
    lead: "Design adaptive AI cores — fine-tuned models, semantic memory, and neural retrieval layers that reason over your data with precision and explainability.",
    sub: "From embedding pipelines and vector search to guardrailed agents, we build brain-like systems that learn, route, and decide in production environments.",
    chips: ["Fine-Tuning", "Vector Search", "Knowledge Graphs", "Model Routing", "Guardrails", "Evals"],
    stats: [
      { value: "<200ms", label: "Typical inference target" },
      { value: "Multi-Modal", label: "Model orchestration" },
      { value: "Secure", label: "Enterprise guardrails" },
    ],
    primaryCta: { to: "/contact", label: "Build Neural Stack" },
    secondaryCta: { to: "/services", label: "View AI Services" },
    signal: "embed.index() → retrieve.hybrid() → agent.execute() · Intelligence that stays accountable.",
  },
] as const;

const SLIDE_MS = 9000;
const SWIPE_THRESHOLD_PX = 48;

export function HomeFrostHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const slide = heroSlides[index]!;
  const BadgeIcon = slide.badgeIcon;
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const swipeStart = useRef<{ x: number; y: number; pointerId?: number } | null>(null);
  const resumeTimer = useRef<number | null>(null);

  const bumpAutoplayPause = useCallback(() => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    setPaused(true);
    resumeTimer.current = window.setTimeout(() => {
      setPaused(false);
      resumeTimer.current = null;
    }, SLIDE_MS);
  }, []);

  const applySwipeDelta = useCallback(
    (dx: number, dy: number) => {
      if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > SWIPE_THRESHOLD_PX) return;

      bumpAutoplayPause();
      setIndex((current) => {
        const total = heroSlides.length;
        if (dx < 0) return (current + 1) % total;
        return (current - 1 + total) % total;
      });
    },
    [bumpAutoplayPause],
  );

  const onSwipePointerDown = useCallback((event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const target = event.target as HTMLElement;
    if (target.closest("a, button, input, textarea, select, label")) return;

    swipeStart.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
  }, []);

  const onSwipePointerUp = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!swipeStart.current) return;
      if (swipeStart.current.pointerId !== undefined && swipeStart.current.pointerId !== event.pointerId) {
        return;
      }
      const dx = event.clientX - swipeStart.current.x;
      const dy = event.clientY - swipeStart.current.y;
      swipeStart.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
      applySwipeDelta(dx, dy);
    },
    [applySwipeDelta],
  );

  const onSwipePointerCancel = useCallback((event: React.PointerEvent<HTMLElement>) => {
    if (swipeStart.current?.pointerId === event.pointerId) {
      swipeStart.current = null;
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (inView && i === index) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [index, inView]);

  useEffect(() => {
    if (paused || !inView) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroSlides.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [paused, inView]);

  useEffect(
    () => () => {
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    },
    [],
  );

  return (
    <section
      ref={sectionRef}
      className="frost-hero frost-hero--swipe"
      aria-roledescription="carousel"
      aria-label="Hero highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDown={onSwipePointerDown}
      onPointerUp={onSwipePointerUp}
      onPointerCancel={onSwipePointerCancel}
    >
      <div className="frost-hero__media" aria-hidden>
        {heroSlides.map((s, i) => (
          <video
            key={s.id}
            ref={(el) => {
              videoRefs.current[i] = el;
            }}
            autoPlay={i === 0}
            loop
            muted
            playsInline
            preload={i === 0 ? "metadata" : "none"}
            className={cn(
              "frost-hero__art hero-zoom",
              i === index ? "frost-hero__art--active" : "frost-hero__art--idle",
            )}
            style={{ objectPosition: s.videoPosition }}
            src={s.videoSrc}
          />
        ))}
        <div className="frost-hero__video-wash" />
        <div className="frost-hero__wash" />
        <div className="frost-hero__veil" />
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-45" />
      </div>

      <div className="frost-hero__content relative z-10 mx-auto flex w-full max-w-[82rem] flex-1 flex-col items-start justify-center text-left lg:px-14">
        <div key={slide.id} className="frost-hero__slide-copy w-full max-w-3xl">
          <div className="rise flex justify-start">
            <span className="frost-hero__badge">
              <span className="frost-hero__pulse" aria-hidden />
              <BadgeIcon className="h-2.5 w-2.5 shrink-0 text-accent sm:h-3.5 sm:w-3.5" strokeWidth={1.75} />
              <span className="frost-hero__badge-label">{slide.badgeLabel}</span>
            </span>
          </div>

          <h1 className="frost-hero__title rise frost-hero__title--slide">
            <span className="frost-hero__title-line">
              <span>{slide.titleMain}</span>
              <span className="frost-hero__title-accent text-shimmer font-extrabold tracking-normal text-accent">
                {slide.titleAccent}
              </span>
            </span>
          </h1>

          <p className="frost-hero__lead rise">{slide.lead}</p>

          <p className="frost-hero__sub rise">{slide.sub}</p>

          <div className="frost-hero__chips rise">
            {slide.chips.map((item) => (
              <span key={item} className="frost-hero__chip">
                {item}
              </span>
            ))}
          </div>

          <ul className="rise frost-hero__stats grid">
            {slide.stats.map(({ value, label }) => (
              <li key={label} className="frost-hero__stat">
                <p className="frost-hero__stat-value font-display text-foreground uppercase">{value}</p>
                <p className="frost-hero__stat-label text-muted-foreground">{label}</p>
              </li>
            ))}
          </ul>

          <div className="frost-hero__ctas rise flex flex-wrap items-center justify-start">
            <Link to={slide.primaryCta.to} className="frost-pill-cta frost-hero__cta-primary">
              {slide.primaryCta.label}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link to={slide.secondaryCta.to} className="frost-hero__cta-ghost frost-hero__cta-secondary inline-flex items-center gap-2">
              {slide.secondaryCta.label}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <p className="rise frost-hero__signal">
            <span className="text-accent">▸</span> {slide.signal}
          </p>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Slide {index + 1} of {heroSlides.length}
      </p>

      <p
        aria-hidden="true"
        className="frost-hero__watermark absolute right-8 bottom-10 hidden text-6xl sm:block lg:right-14 lg:text-8xl"
      >
        KRAFTIC
      </p>

      <a
        href="#capabilities"
        aria-label="Scroll to capabilities"
        className="frost-hero__scroll-hint absolute left-1/2 z-20 -translate-x-1/2 p-2 text-foreground/75 transition-all duration-300 hover:translate-y-1 hover:text-accent"
      >
        <ArrowDown className="h-6 w-6" strokeWidth={1.35} />
      </a>

      <div className="frost-hero__wave" aria-hidden>
        <svg
          className="frost-hero__wave-svg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="currentColor"
            d="M0,72 C180,104 360,40 540,72 C720,104 900,40 1080,72 C1260,104 1320,88 1440,64 L1440,120 L0,120 Z"
          />
        </svg>
      </div>
    </section>
  );
}