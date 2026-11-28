import { BRAND_GRADIENT_STOPS } from "@/lib/brand";

/** particles.js config for the home hero banner (based on particles.js-master demo). */
export function getHeroParticlesConfig() {
  const isNarrow = typeof window !== "undefined" && window.innerWidth < 768;
  const isDark =
    typeof document !== "undefined" &&
    typeof document.documentElement !== "undefined" &&
    document.documentElement.classList.contains("dark");
  const linkColor = isDark ? BRAND_GRADIENT_STOPS.teal : BRAND_GRADIENT_STOPS.blue;

  return {
    particles: {
      number: {
        value: isNarrow ? 42 : 64,
        density: { enable: true, value_area: 900 },
      },
      color: { value: linkColor },
      shape: { type: "circle" as const, stroke: { width: 0, color: "#000000" } },
      opacity: {
        value: isDark ? 0.52 : 0.48,
        random: true,
        anim: { enable: false, speed: 1, opacity_min: 0.15, sync: false },
      },
      size: {
        value: 2.8,
        random: true,
        anim: { enable: false, speed: 40, size_min: 0.1, sync: false },
      },
      line_linked: {
        enable: true,
        distance: 148,
        color: linkColor,
        opacity: isDark ? 0.38 : 0.34,
        width: 1.05,
      },
      move: {
        enable: true,
        speed: 1.35,
        direction: "none" as const,
        random: true,
        straight: false,
        out_mode: "out" as const,
        attract: { enable: false, rotateX: 600, rotateY: 1200 },
      },
    },
    interactivity: {
      detect_on: "window" as const,
      events: {
        onhover: { enable: true, mode: "grab" as const },
        onclick: { enable: false, mode: "push" as const },
        resize: true,
      },
      modes: {
        grab: {
          distance: 168,
          line_linked: { opacity: 0.62 },
        },
        repulse: { distance: 140 },
        push: { particles_nb: 3 },
        remove: { particles_nb: 2 },
      },
    },
    retina_detect: true,
  };
}

/** Footer link grid — drifting network that grabs toward the cursor. */
export function getFooterParticlesConfig() {
  const isNarrow = typeof window !== "undefined" && window.innerWidth < 768;
  const isDark =
    typeof document !== "undefined" &&
    typeof document.documentElement !== "undefined" &&
    document.documentElement.classList.contains("dark");
  const linkColor = isDark ? BRAND_GRADIENT_STOPS.teal : BRAND_GRADIENT_STOPS.blue;

  return {
    particles: {
      number: {
        value: isNarrow ? 36 : 58,
        density: { enable: true, value_area: 820 },
      },
      color: { value: linkColor },
      shape: { type: "circle" as const, stroke: { width: 0, color: "#000000" } },
      opacity: {
        value: isDark ? 0.55 : 0.5,
        random: true,
        anim: { enable: true, speed: 0.6, opacity_min: 0.16, sync: false },
      },
      size: {
        value: 2.4,
        random: true,
        anim: { enable: false, speed: 40, size_min: 0.1, sync: false },
      },
      line_linked: {
        enable: true,
        distance: 140,
        color: linkColor,
        opacity: isDark ? 0.4 : 0.36,
        width: 1,
      },
      move: {
        enable: true,
        speed: 1.2,
        direction: "none" as const,
        random: true,
        straight: false,
        out_mode: "bounce" as const,
        attract: { enable: false, rotateX: 600, rotateY: 1200 },
      },
    },
    interactivity: {
      detect_on: "window" as const,
      events: {
        onhover: { enable: true, mode: "grab" as const },
        onclick: { enable: false, mode: "push" as const },
        resize: true,
      },
      modes: {
        grab: {
          distance: 160,
          line_linked: { opacity: 0.7 },
        },
        repulse: { distance: 140 },
        push: { particles_nb: 3 },
        remove: { particles_nb: 2 },
      },
    },
    retina_detect: true,
  };
}

/** Capabilities / What We Do section — visible network + grab on hover. */
export function getCapabilitiesSectionParticlesConfig() {
  const isNarrow = typeof window !== "undefined" && window.innerWidth < 768;
  const isDark =
    typeof document !== "undefined" &&
    typeof document.documentElement !== "undefined" &&
    document.documentElement.classList.contains("dark");
  const linkColor = isDark ? BRAND_GRADIENT_STOPS.teal : BRAND_GRADIENT_STOPS.blue;

  return {
    particles: {
      number: {
        value: isNarrow ? 54 : 92,
        density: { enable: true, value_area: 820 },
      },
      color: { value: linkColor },
      shape: { type: "circle" as const, stroke: { width: 0, color: "#000000" } },
      opacity: {
        value: isDark ? 0.68 : 0.62,
        random: true,
        anim: { enable: true, speed: 0.85, opacity_min: 0.22, sync: false },
      },
      size: {
        value: 3.1,
        random: true,
        anim: { enable: true, speed: 22, size_min: 0.55, sync: false },
      },
      line_linked: {
        enable: true,
        distance: 158,
        color: linkColor,
        opacity: isDark ? 0.5 : 0.46,
        width: 1.15,
      },
      move: {
        enable: true,
        speed: 1.55,
        direction: "none" as const,
        random: true,
        straight: false,
        out_mode: "bounce" as const,
        attract: { enable: false, rotateX: 600, rotateY: 1200 },
      },
    },
    interactivity: {
      detect_on: "window" as const,
      events: {
        onhover: { enable: true, mode: "grab" as const },
        onclick: { enable: true, mode: "repulse" as const },
        resize: true,
      },
      modes: {
        grab: {
          distance: 255,
          line_linked: { opacity: 0.88 },
        },
        repulse: { distance: 145, duration: 0.45 },
        push: { particles_nb: 3 },
        remove: { particles_nb: 2 },
      },
    },
    retina_detect: true,
  };
}

/** Frost home hero — full banner, continuous drift + grab on hover. */
export function getFrostHeroParticlesConfig() {
  const isNarrow = typeof window !== "undefined" && window.innerWidth < 768;
  const isDark =
    typeof document !== "undefined" &&
    typeof document.documentElement !== "undefined" &&
    document.documentElement.classList.contains("dark");
  const linkColor = isDark ? BRAND_GRADIENT_STOPS.teal : BRAND_GRADIENT_STOPS.blue;

  return {
    particles: {
      number: {
        value: isNarrow ? 56 : 78,
        density: { enable: true, value_area: 750 },
      },
      color: { value: linkColor },
      shape: { type: "circle" as const, stroke: { width: 0, color: "#000000" } },
      opacity: {
        value: isDark ? 0.5 : 0.46,
        random: true,
        anim: { enable: true, speed: 0.7, opacity_min: 0.14, sync: false },
      },
      size: {
        value: 2.6,
        random: true,
        anim: { enable: true, speed: 18, size_min: 0.4, sync: false },
      },
      line_linked: {
        enable: true,
        distance: 142,
        color: linkColor,
        opacity: isDark ? 0.36 : 0.32,
        width: 1,
      },
      move: {
        enable: true,
        speed: 1.75,
        direction: "none" as const,
        random: true,
        straight: false,
        out_mode: "bounce" as const,
        attract: { enable: false, rotateX: 600, rotateY: 1200 },
      },
    },
    interactivity: {
      detect_on: "window" as const,
      events: {
        onhover: { enable: true, mode: "grab" as const },
        onclick: { enable: false, mode: "push" as const },
        resize: true,
      },
      modes: {
        grab: {
          distance: 190,
          line_linked: { opacity: 0.72 },
        },
        repulse: { distance: 140 },
        push: { particles_nb: 3 },
        remove: { particles_nb: 2 },
      },
    },
    retina_detect: true,
  };
}