import { useEffect, useState } from "react";

const FOOTER_ID = "site-footer";

function readProgress() {
  const footer = document.getElementById(FOOTER_ID);
  if (!footer) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max));
  }

  const footerBottom = window.scrollY + footer.getBoundingClientRect().bottom;
  const maxScroll = footerBottom - window.innerHeight;
  if (maxScroll <= 0) return 1;
  return Math.min(1, Math.max(0, window.scrollY / maxScroll));
}

export function useScrollHeroFrames(enabled: boolean) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const tick = () => {
      raf = 0;
      setProgress(reduced ? 0 : readProgress());
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);

  const objectPositionY = 42 + progress * 58;

  return { progress, objectPosition: `center ${objectPositionY}%` as const };
}