import { cn } from "@/lib/utils";

const DEFAULT_SRC = "/hero-sphere.mp4";

type Props = {
  variant: "sphere" | "panel";
  className?: string;
  src?: string;
};

export function BentoMotionClip({ variant, className, src = DEFAULT_SRC }: Props) {
  return (
    <div className={cn("bento-motion-clip", `bento-motion-clip--${variant}`, className)} aria-hidden>
      <video autoPlay loop muted playsInline preload="metadata" className="bento-motion-clip__video" src={src} />
      <div className="bento-motion-clip__veil" />
    </div>
  );
}