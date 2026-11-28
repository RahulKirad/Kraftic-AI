import type {
  getCapabilitiesSectionParticlesConfig,
  getFooterParticlesConfig,
  getHeroParticlesConfig,
} from "@/lib/hero-particles-config";

type ParticlesConfig =
  | ReturnType<typeof getHeroParticlesConfig>
  | ReturnType<typeof getCapabilitiesSectionParticlesConfig>
  | ReturnType<typeof getFooterParticlesConfig>;

export type ParticlesInstance = {
  pJS: {
    fn: { drawAnimFrame?: number };
    tmp: { checkAnimFrame?: number };
    canvas: { el: HTMLCanvasElement };
  };
};

declare global {
  interface Window {
    particlesJS?: (tagId: string, params: ParticlesConfig) => void;
    pJSDom?: ParticlesInstance[];
  }
}

let loadPromise: Promise<void> | null = null;

function ensureParticlesRegistry() {
  if (!Array.isArray(window.pJSDom)) {
    window.pJSDom = [];
  }
}

export function loadParticlesScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.particlesJS) return Promise.resolve();
  if (loadPromise) return loadPromise;

  loadPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "/particles.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load particles.js"));
    document.head.appendChild(script);
  });

  return loadPromise;
}

/** Avoid particles.js destroypJS — it nulls the global pJSDom registry and breaks later inits. */
export function destroyParticlesInstance(containerId: string) {
  if (typeof window === "undefined") return;

  ensureParticlesRegistry();
  const registry = window.pJSDom;
  if (!registry) return;
  for (let index = registry.length - 1; index >= 0; index -= 1) {
    const instance = registry[index]?.pJS;
    if (!instance || instance.canvas.el.parentElement?.id !== containerId) continue;
    if (instance.fn.drawAnimFrame !== undefined) {
      window.cancelAnimationFrame(instance.fn.drawAnimFrame);
    }
    if (instance.tmp.checkAnimFrame !== undefined) {
      window.cancelAnimationFrame(instance.tmp.checkAnimFrame);
    }
    instance.canvas.el.remove();
    registry.splice(index, 1);
  }
  document.getElementById(containerId)?.querySelector(".particles-js-canvas-el")?.remove();
}

export function initHeroParticles(containerId: string, config: ParticlesConfig) {
  ensureParticlesRegistry();
  window.particlesJS?.(containerId, config);
}