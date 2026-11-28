import { useEffect, useId } from "react";
import {
  getCapabilitiesSectionParticlesConfig,
  getFooterParticlesConfig,
  getHeroParticlesConfig,
} from "@/lib/hero-particles-config";
import { destroyParticlesInstance, initHeroParticles, loadParticlesScript } from "@/lib/load-particles";
import { cn } from "@/lib/utils";

type ParticlesConfigFactory =
  | typeof getHeroParticlesConfig
  | typeof getCapabilitiesSectionParticlesConfig
  | typeof getFooterParticlesConfig;

type HeroParticlesBackgroundProps = {
  className?: string;
  /** Replaces the hero particle frame styles when this layer is used elsewhere. */
  frameClassName?: string;
  idPrefix?: string;
  getConfig?: ParticlesConfigFactory;
};

export function HeroParticlesBackground({
  className,
  frameClassName = "av-hero__particles",
  idPrefix = "av-hero-particles",
  getConfig = getHeroParticlesConfig,
}: HeroParticlesBackgroundProps = {}) {
  const reactId = useId();
  const containerId = `${idPrefix}-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;

    const boot = () => {
      if (cancelled || !document.getElementById(containerId)) return;
      try {
        destroyParticlesInstance(containerId);
        initHeroParticles(containerId, getConfig());
      } catch {
        /* decorative */
      }
    };

    void loadParticlesScript()
      .then(boot)
      .catch(() => {
        /* decorative layer — fail silently */
      });

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        window.requestAnimationFrame(boot);
      }, 200);
    };

    const themeObserver = new MutationObserver(() => {
      window.requestAnimationFrame(boot);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      themeObserver.disconnect();
      destroyParticlesInstance(containerId);
    };
  }, [containerId, getConfig]);

  return <div id={containerId} className={cn(frameClassName, className)} aria-hidden />;
}