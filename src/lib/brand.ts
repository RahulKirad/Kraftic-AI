export const LOGO_SRC = "/kraftic-ai-logo.png";
export const LOGO_NAV_SRC = "/kraftic-ai-nav-logo.png";
export const LOGO_REVEAL_SRC = "/hero-logo-reveal.mp4";
/** Sphere loop behind the hero figure — add `hero-figure.png` (transparent) on top in /public */
export const HERO_SPHERE_SRC = "/hero-sphere.mp4";
export const HERO_FIGURE_SRC = "/hero-figure.png";
export const HERO_FLOAT_AVATAR_SRC = "/hero-float-avatar.png";

export const FEATURE_ICONS = {
  ai: "/feature-icons/ai-chip.png",
  feedback: "/feature-icons/feedback-dashboard.png",
  customization: "/feature-icons/customization.png",
  engineering: "/feature-icons/full-stack.png",
  design: "/feature-icons/design-assistant.png",
  scalable: "/feature-icons/responsive-cloud.png",
} as const;
export const LOGO_ALT = "KRAFTIC-AI";

export const LOGO_NAV_REVEAL_KEY = "kraftic-logo-nav-reveal-done";

/** Logo gradient stops — mirrored as `--brand-*` CSS variables in `styles.css` */
export const BRAND_GRADIENT_STOPS = {
  lime: "#9AE62A",
  cyan: "#1FC8E8",
  teal: "#1A9FB5",
  blue: "#1E4FC4",
  navy: "#0E1A3A",
} as const;