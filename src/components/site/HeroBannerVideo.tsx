const HERO_VIDEO_SRC = "/hero-sphere.mp4";

export function HeroBannerVideo() {
  return (
    <div className="hero-banner__media" aria-hidden>
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="hero-banner__video"
        src={HERO_VIDEO_SRC}
      />
      <div className="hero-banner__veil" />
    </div>
  );
}