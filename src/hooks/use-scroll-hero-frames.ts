import { useEffect, useState } from "react";
import { preloadScrollFrame, SCROLL_FRAME_COUNT } from "@/lib/scroll-frames";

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
  const [frameIndex, setFrameIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const tick = () => {
      raf = 0;
      const p = reduced ? 0 : readProgress();
      setProgress(p);
      const next = reduced ? 0 : Math.min(SCROLL_FRAME_COUNT - 1, Math.floor(p * (SCROLL_FRAME_COUNT - 1) + 0.0001));
      setFrameIndex((prev) => {
        if (prev !== next) {
          preloadScrollFrame(next + 1);
          preloadScrollFrame(next - 1);
        }
        return next;
      });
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

  return { frameIndex, progress, objectPosition: `center ${objectPositionY}%` as const };
}