import { useCallback, useEffect, useState } from "react";
import { LOGO_ALT, LOGO_NAV_REVEAL_KEY, LOGO_NAV_SRC } from "@/lib/brand";
import { cn } from "@/lib/utils";

type LogoIntroOverlayProps = {
  onComplete: () => void;
};

export function LogoIntroOverlay({ onComplete }: LogoIntroOverlayProps) {
  const [phase, setPhase] = useState<"in" | "out">("in");

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(LOGO_NAV_REVEAL_KEY, "1");
    } catch {
      /* ignore */
    }
    onComplete();
  }, [onComplete]);

  const startExit = useCallback(() => {
    setPhase((current) => (current === "out" ? current : "out"));
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.add("logo-intro-active");
    return () => document.documentElement.classList.remove("logo-intro-active");
  }, []);

  useEffect(() => {
    if (phase !== "in") return;
    const holdMs = 900;
    const id = window.setTimeout(startExit, holdMs);
    return () => window.clearTimeout(id);
  }, [phase, startExit]);

  useEffect(() => {
    if (phase !== "out") return;
    const id = window.setTimeout(finish, 520);
    return () => window.clearTimeout(id);
  }, [phase, finish]);

  return (
    <div
      className={cn("logo-intro-overlay", phase === "out" && "logo-intro-overlay--exit")}
      role="presentation"
      onClick={startExit}
      onKeyDown={(e) => {
        if (e.key === "Escape" || e.key === "Enter" || e.key === " ") startExit();
      }}
    >
      <img
        src={LOGO_NAV_SRC}
        alt={LOGO_ALT}
        className="logo-intro-overlay__img"
        width={544}
        height={181}
        decoding="async"
        fetchPriority="high"
      />
    </div>
  );
}