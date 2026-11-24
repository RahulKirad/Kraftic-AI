import { useEffect, useId } from "react";
import { getHeroParticlesConfig } from "@/lib/hero-particles-config";
import { destroyParticlesInstance, initHeroParticles, loadParticlesScript } from "@/lib/load-particles";

export function HeroParticlesBackground() {
  const reactId = useId();
  const containerId = `av-hero-particles-${reactId.replace(/:/g, "")}`;

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;

    const boot = () => {
      if (cancelled || !document.getElementById(containerId)) return;
      destroyParticlesInstance(containerId);
      initHeroParticles(containerId, getHeroParticlesConfig());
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
  }, [containerId]);

  return <div id={containerId} className="av-hero__particles" aria-hidden />;
}