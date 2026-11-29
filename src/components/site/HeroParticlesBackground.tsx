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
    let started = false;
    let resizeTimer: number | undefined;
    let themeObserver: MutationObserver | undefined;

    const boot = () => {
      if (cancelled || !document.getElementById(containerId)) return;
      try {
        destroyParticlesInstance(containerId);
        initHeroParticles(containerId, getConfig());
      } catch {
        /* decorative */
      }
    };

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        window.requestAnimationFrame(boot);
      }, 200);
    };

    const startParticles = () => {
      if (started || cancelled) return;
      started = true;
      void loadParticlesScript()
        .then(boot)
        .catch(() => {
          /* decorative layer — fail silently */
        });

      themeObserver = new MutationObserver(() => {
        window.requestAnimationFrame(boot);
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class", "data-theme"],
      });
      window.addEventListener("resize", onResize);
    };

    const host = document.getElementById(containerId);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          startParticles();
          io.disconnect();
        }
      },
      { rootMargin: "250px 0px" },
    );
    if (host) io.observe(host);
    else startParticles();

    return () => {
      cancelled = true;
      io.disconnect();
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      themeObserver?.disconnect();
      destroyParticlesInstance(containerId);
    };
  }, [containerId, getConfig]);

  return <div id={containerId} className={cn(frameClassName, className)} aria-hidden />;
}