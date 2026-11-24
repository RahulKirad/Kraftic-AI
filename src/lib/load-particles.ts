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

export function destroyParticlesInstance(containerId: string) {
  const instances = window.pJSDom;
  if (!instances?.length) return;

  const index = instances.findIndex((p) => p.canvas.el.parentElement?.id === containerId);
  if (index < 0) return;

  try {
    instances[index].fn.vendors.destroypJS();
  } catch {
    const root = document.getElementById(containerId);
    root?.querySelector(".particles-js-canvas-el")?.remove();
  }

  instances.splice(index, 1);
}

export function initHeroParticles(containerId: string, config: ParticlesConfig) {
  window.particlesJS?.(containerId, config);
}