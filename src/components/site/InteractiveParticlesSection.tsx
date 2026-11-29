import { useEffect, useRef, type ReactNode } from "react";
import { INTERACTIVE_PARTICLES_PROFILE_SRC } from "@/lib/brand";
import { cn } from "@/lib/utils";

type InteractiveParticlesSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function InteractiveParticlesSection({ children, className, id }: InteractiveParticlesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const galaxyRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let cancelled = false;
    let started = false;
    let dispose: (() => void) | undefined;

    const startEngine = () => {
      if (started || cancelled) return;
      started = true;
      void Promise.all([
        import("@/lib/interactive-particles/InteractiveParticlesEngine"),
        import("@/lib/interactive-particles/GalaxyField"),
      ]).then(([{ InteractiveParticlesEngine }, { GalaxyField }]) => {
        const background = backgroundRef.current;
        const galaxyHost = galaxyRef.current;
        const currentSection = sectionRef.current;
        if (cancelled || !background || !galaxyHost || !currentSection) return;
        const engine = new InteractiveParticlesEngine({
          imageSrc: INTERACTIVE_PARTICLES_PROFILE_SRC,
          cropSubject: true,
          hollow: true,
          threshold: 168,
          sampleMax: 520,
          pointSize: 1.25,
          scatter: 0.12,
          idleTouch: false,
          centerBelowPx: 768,
        });
        const galaxy = new GalaxyField();
        engine.mount(background, background);
        galaxy.mount(galaxyHost);
        const observer = new ResizeObserver(() => {
          engine.resize();
          galaxy.resize();
        });
        observer.observe(background);
        observer.observe(currentSection);
        dispose = () => {
          observer.disconnect();
          engine.unmount();
          galaxy.unmount();
        };
      });
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          startEngine();
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(section);

    return () => {
      cancelled = true;
      io.disconnect();
      dispose?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cn("interactive-particles-section relative", className)}
    >
      <div ref={galaxyRef} className="interactive-particles-section__galaxy" aria-hidden="true" />
      <div className="interactive-particles-section__layout">
        <div ref={backgroundRef} className="interactive-particles-section__stage" aria-hidden="true" />
        <div className="interactive-particles-section__content">{children}</div>
      </div>
    </section>
  );
}
