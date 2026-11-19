import { useEffect } from "react";
import { scrollFrameSrc, preloadScrollFrame, SCROLL_FRAME_COUNT } from "@/lib/scroll-frames";
import { useScrollHeroFrames } from "@/hooks/use-scroll-hero-frames";

type Props = {
  enabled?: boolean;
};

export function ScrollHeroSequence({ enabled = true }: Props) {
  const { frameIndex, progress, objectPosition } = useScrollHeroFrames(enabled);

  useEffect(() => {
    if (!enabled) return;
    for (let i = 0; i < Math.min(6, SCROLL_FRAME_COUNT); i++) preloadScrollFrame(i);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className="scroll-hero-sequence"
      aria-hidden
      data-scroll-progress={progress.toFixed(3)}
      data-frame={frameIndex + 1}
      style={{ opacity: progress >= 0.985 ? 0 : 1 }}
    >
      <img
        key={frameIndex}
        src={scrollFrameSrc(frameIndex)}
        alt=""
        width={1280}
        height={720}
        className="scroll-hero-sequence__frame"
        style={{ objectPosition }}
        decoding="async"
        fetchPriority={frameIndex === 0 ? "high" : "auto"}
      />
      <div className="scroll-hero-sequence__veil" />
    </div>
  );
}