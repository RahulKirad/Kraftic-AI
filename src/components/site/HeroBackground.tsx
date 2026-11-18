import { useEffect, useState } from "react";
import heroPoster from "@/assets/hero-monolith.jpg";

const posterClass =
  "hero-zoom hero-media absolute inset-0 h-full w-full object-cover";

export function HeroBackground() {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    setShowVideo(true);
  }, []);

  if (!showVideo) {
    return (
      <img
        src={heroPoster}
        alt=""
        width={1920}
        height={1088}
        className={posterClass}
        fetchPriority="high"
      />
    );
  }

  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      aria-hidden
      className={posterClass}
      poster={heroPoster}
    >
      <source src="/hero-particles.mp4" type="video/mp4" />
    </video>
  );
}