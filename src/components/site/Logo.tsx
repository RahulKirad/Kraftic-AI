import { Link } from "@tanstack/react-router";
import { useLayoutEffect, useRef, useState } from "react";
import {
  LOGO_ALT,
  LOGO_NAV_REVEAL_KEY,
  LOGO_NAV_SRC,
  LOGO_REVEAL_SRC,
  LOGO_SRC,
} from "@/lib/brand";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "nav" | "footer";
};

export function Logo({ className, variant = "nav" }: LogoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [settled, setSettled] = useState(variant !== "nav");
  const [showVideo, setShowVideo] = useState(false);

  useLayoutEffect(() => {
    if (variant !== "nav") return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const alreadySeen = sessionStorage.getItem(LOGO_NAV_REVEAL_KEY) === "1";

    if (mq.matches || alreadySeen) {
      setSettled(true);
      setShowVideo(false);
      return;
    }

    setShowVideo(true);
    setSettled(false);
  }, [variant]);

  const finishReveal = () => {
    setSettled(true);
    setShowVideo(false);
    try {
      sessionStorage.setItem(LOGO_NAV_REVEAL_KEY, "1");
    } catch {
      /* private mode */
    }
  };

  return (
    <Link
      to="/"
      className={cn(
        "site-logo",
        variant === "nav" && "site-logo--nav",
        variant === "footer" && "site-logo--footer",
        variant === "nav" && showVideo && !settled && "site-logo--reveal",
        className,
      )}
    >
      {variant === "nav" && showVideo && !settled && (
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          preload="auto"
          className="site-logo__video"
          src={LOGO_REVEAL_SRC}
          onEnded={finishReveal}
          onError={finishReveal}
        />
      )}

      <img
        src={variant === "nav" ? LOGO_NAV_SRC : LOGO_SRC}
        alt={LOGO_ALT}
        className={cn(
          "site-logo__img",
          variant === "nav" && !settled && showVideo && "site-logo__img--standby",
          variant === "nav" && settled && "site-logo__img--settled",
        )}
        width={variant === "nav" ? 544 : 334}
        height={variant === "nav" ? 181 : 188}
        decoding="async"
        fetchPriority={variant === "nav" ? "high" : "auto"}
      />
    </Link>
  );
}

export { LOGO_ALT, LOGO_SRC };