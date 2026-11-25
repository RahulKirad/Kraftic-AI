import type { getHeroParticlesConfig } from "@/lib/hero-particles-config";

type ParticlesConfig = ReturnType<typeof getHeroParticlesConfig>;

export type ParticlesInstance = {
  fn: { vendors: { destroypJS: () => void } };
  canvas: { el: HTMLCanvasElement };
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

  const root = document.getElementById(containerId);
  root?.querySelector(".particles-js-canvas-el")?.remove();

  ensureParticlesRegistry();
  const index = window.pJSDom!.findIndex((p) => p.canvas.el.parentElement?.id === containerId);
  if (index >= 0) {
    window.pJSDom!.splice(index, 1);
  }
}

export function initHeroParticles(containerId: string, config: ParticlesConfig) {
  ensureParticlesRegistry();
  window.particlesJS?.(containerId, config);
}