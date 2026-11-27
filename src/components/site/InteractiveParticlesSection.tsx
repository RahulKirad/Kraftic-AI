import type { ReactNode } from "react";
import { HeroParticlesBackground } from "@/components/site/HeroParticlesBackground";
import { getCapabilitiesSectionParticlesConfig } from "@/lib/hero-particles-config";
import { cn } from "@/lib/utils";

type InteractiveParticlesSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function InteractiveParticlesSection({ children, className, id }: InteractiveParticlesSectionProps) {
  return (
    <section
      id={id}
      className={cn("interactive-particles-section relative overflow-hidden", className)}
    >
      <HeroParticlesBackground
        idPrefix="capabilities-particles"
        className="interactive-particles-section__bg"
        getConfig={getCapabilitiesSectionParticlesConfig}
      />
      <div className="interactive-particles-section__veil" aria-hidden />
      <div className="interactive-particles-section__content relative z-10">{children}</div>
      <p className="sr-only">Particle network background — move the cursor to pull connected nodes.</p>
    </section>
  );
}