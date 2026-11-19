import { useEffect, useRef, useState } from "react";
import { useScrollHeroFrames } from "@/hooks/use-scroll-hero-frames";

const HERO_VIDEO_SRC = "/hero-sphere.mp4";

type Props = {
  enabled?: boolean;
};

export function LandingHeroVideo({ enabled = true }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const durationRef = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { progress, objectPosition } = useScrollHeroFrames(enabled);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const video = videoRef.current;
    if (!video) return;

    const onMeta = () => {
      durationRef.current = video.duration;
      video.pause();
      if (reducedMotion) {
        video.currentTime = 0;
        return;
      }
      video.currentTime = Math.min(durationRef.current, Math.max(0, progress * durationRef.current));
    };

    video.addEventListener("loadedmetadata", onMeta);
    if (video.readyState >= 1) onMeta();

    return () => video.removeEventListener("loadedmetadata", onMeta);
  }, [enabled, progress, reducedMotion]);

  useEffect(() => {
    if (!enabled || reducedMotion) return;
    const video = videoRef.current;
    if (!video || !durationRef.current) return;

    const target = progress * durationRef.current;
    if (Math.abs(video.currentTime - target) > 0.04) {
      video.currentTime = target;
    }
  }, [enabled, progress, reducedMotion]);

  if (!enabled) return null;

  return (
    <div
      className="scroll-hero-sequence"
      aria-hidden
      data-scroll-progress={progress.toFixed(3)}
    >
      <video
        ref={videoRef}
        src={HERO_VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        loop={reducedMotion}
        autoPlay={reducedMotion}
        className="scroll-hero-sequence__frame"
        style={{ objectPosition }}
      />
      <div className="scroll-hero-sequence__veil" />
    </div>
  );
}