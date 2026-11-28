import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type InteractiveParticlesSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function InteractiveParticlesSection({ children, className, id }: InteractiveParticlesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;
    void import("@/lib/interactive-particles/InteractiveParticlesEngine").then(({ InteractiveParticlesEngine }) => {
      const background = backgroundRef.current;
      const section = sectionRef.current;
      if (cancelled || !background || !section) return;
      const engine = new InteractiveParticlesEngine({ imageSrc: "/interactive-particles/sample-03.png" });
      engine.mount(background, section);
      const observer = new ResizeObserver(() => engine.resize());
      observer.observe(background);
      dispose = () => {
        observer.disconnect();
        engine.unmount();
      };
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cn("interactive-particles-section relative overflow-hidden", className)}
    >
      <div ref={backgroundRef} className="interactive-particles-section__bg" aria-hidden="true" />
      <div className="interactive-particles-section__veil" aria-hidden />
      <div className="interactive-particles-section__content relative z-10">{children}</div>
    </section>
  );
}