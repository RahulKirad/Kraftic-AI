import { afterEach, describe, expect, it, vi } from "vitest";
import { destroyParticlesInstance } from "./load-particles";

afterEach(() => {
  document.body.replaceChildren();
  delete window.pJSDom;
  vi.restoreAllMocks();
});

describe("particle background cleanup", () => {
  it("cancels the section animation without removing another background", () => {
    const section = document.createElement("div");
    section.id = "capabilities-particles";
    const hero = document.createElement("div");
    hero.id = "hero-particles";
    const sectionCanvas = document.createElement("canvas");
    const heroCanvas = document.createElement("canvas");
    section.append(sectionCanvas);
    hero.append(heroCanvas);
    document.body.append(section, hero);
    const sectionEntry = { pJS: { canvas: { el: sectionCanvas }, fn: { drawAnimFrame: 17 }, tmp: { checkAnimFrame: 18 } } };
    const heroEntry = { pJS: { canvas: { el: heroCanvas }, fn: { drawAnimFrame: 19 }, tmp: {} } };
    window.pJSDom = [sectionEntry, heroEntry];
    const cancel = vi.spyOn(window, "cancelAnimationFrame");

    destroyParticlesInstance(section.id);

    expect(cancel).toHaveBeenCalledWith(17);
    expect(cancel).toHaveBeenCalledWith(18);
    expect(cancel).not.toHaveBeenCalledWith(19);
    expect(sectionCanvas.isConnected).toBe(false);
    expect(heroCanvas.isConnected).toBe(true);
    expect(window.pJSDom).toEqual([heroEntry]);
    expect(() => destroyParticlesInstance(section.id)).not.toThrow();
  });
});