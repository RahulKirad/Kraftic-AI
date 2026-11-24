import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteContainer } from "@/components/site/SiteContainer";
import { projects, type Project } from "@/lib/content";
import { cn } from "@/lib/utils";

const SLIDE_INTERVAL_MS = 60_000;

const projectTags: Record<string, [string, string]> = {
  "flux-corporation": ["#CorporateWeb", "#DigitalExperience"],
  cottonunique: ["#Ecommerce", "#SustainableRetail"],
  "kalkata-jewels": ["#B2BPlatform", "#JewelleryTech"],
};

function ProjectMark({ name }: { name: string }) {
  const initial = name.replace(/[^a-zA-Z]/g, "").charAt(0) || "K";
  return (
    <span className="proj-stack-mark" aria-hidden>
      {initial}
    </span>
  );
}

function ProjectStackCardBody({ project }: { project: Project }) {
  const tags = projectTags[project.slug] ?? ["#Engineering", "#DigitalProduct"];

  return (
    <div className="proj-stack-card__frame">
      <div className="proj-stack-card__copy">
        <ProjectMark name={project.name} />
        <h3 className="proj-stack-card__title">{project.name}</h3>
        <p className="proj-stack-card__desc">{project.description}</p>
        <ul className="proj-stack-card__tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="proj-stack-card__explore"
        >
          Explore project
        </a>
        <Link to="/portfolio/$slug" params={{ slug: project.slug }} className="proj-stack-card__case">
          Case study <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="proj-stack-card__tv" aria-label={`${project.name} live site preview`}>
        <div className="proj-stack-tv">
          <div className="proj-stack-tv__bezel">
            <iframe
              key={project.slug}
              src={project.url}
              title={`${project.name} website`}
              className="proj-stack-tv__iframe"
              loading="lazy"
              tabIndex={-1}
            />
            <div className="proj-stack-tv__scan" aria-hidden />
            <div className="proj-stack-tv__glow" aria-hidden />
          </div>
          <p className="proj-stack-tv__label">Live preview · {project.name}</p>
        </div>
      </div>
    </div>
  );
}

function ProjectStackCard({
  project,
  stackOffset,
  isActive,
  onFocus,
}: {
  project: Project;
  stackOffset: number;
  isActive: boolean;
  onFocus: () => void;
}) {
  if (!isActive) {
    return (
      <article
        className="proj-stack-card proj-stack-card--tab"
        style={
          {
            "--proj-stack-offset": stackOffset,
            zIndex: 24 - stackOffset,
          } as CSSProperties
        }
        onClick={onFocus}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onFocus();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Show ${project.name} project`}
      >
        <span className="proj-stack-card__tab-label">{project.name}</span>
      </article>
    );
  }

  return (
    <article
      key={project.slug}
      className="proj-stack-card proj-stack-card--active proj-stack-card--enter"
      style={{ zIndex: 30 } as CSSProperties}
    >
      <ProjectStackCardBody project={project} />
    </article>
  );
}

export function HomeFeaturedProjectsStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [timerEpoch, setTimerEpoch] = useState(0);
  const pausedRef = useRef(false);
  const count = projects.length;

  const stackOffset = useCallback(
    (index: number) => (index - activeIndex + count) % count,
    [activeIndex, count],
  );

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((index + count) % count);
      setTimerEpoch((e) => e + 1);
    },
    [count],
  );

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
    setTimerEpoch((e) => e + 1);
  }, [count]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
    setTimerEpoch((e) => e + 1);
  }, [count]);

  useEffect(() => {
    if (count <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      setActiveIndex((prev) => (prev + 1) % count);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [count, timerEpoch]);

  return (
    <section className="home-projects-stack home-projects-stack--light home-landing-section w-full">
      <SiteContainer as="div" className="home-projects-stack__inner py-16 pt-20 sm:py-20 sm:pt-24 md:px-8 lg:py-24">
        <div className="home-projects-stack__head">
          <div className="home-projects-stack__head-copy">
            <p className="home-projects-stack__label">Featured Projects</p>
            <h2 className="home-projects-stack__title">
              Projects That <span className="home-projects-stack__title-accent">Drive Impact</span>
            </h2>
          </div>
          <div className="home-projects-stack__head-aside">
            <p className="home-projects-stack__lede">
              We believe innovation happens best through collaboration — combining advanced AI, software engineering,
              and human-centered design for measurable outcomes.
            </p>
            <Button asChild size="sm" className="home-projects-stack__explore-all label-mono">
              <Link to="/portfolio">Explore all</Link>
            </Button>
          </div>
        </div>

        <div
          className="proj-stack-stage"
          aria-roledescription="carousel"
          aria-label="Featured project carousel"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
        >
          {projects.map((project, index) => (
            <ProjectStackCard
              key={project.slug}
              project={project}
              stackOffset={stackOffset(index)}
              isActive={index === activeIndex}
              onFocus={() => goTo(index)}
            />
          ))}

          <div className="proj-stack-controls">
            <button type="button" className="proj-stack-nav" onClick={goPrev} aria-label="Previous project">
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <div className="proj-stack-dots" role="tablist" aria-label="Select project">
              {projects.map((project, index) => (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  aria-label={project.name}
                  className={cn("proj-stack-dot", index === activeIndex && "proj-stack-dot--active")}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>

            <button type="button" className="proj-stack-nav proj-stack-nav--next" onClick={goNext} aria-label="Next project">
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="proj-stack-hint label-mono" aria-live="polite">
          Showing {activeIndex + 1} of {count} · Advances automatically every minute
        </p>
      </SiteContainer>
    </section>
  );
}