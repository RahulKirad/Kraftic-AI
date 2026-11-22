const HERO_SPHERE_SRC = "/hero-sphere.mp4";

export function HeroBannerVideo() {
  return (
    <div className="hero-banner__media hero-banner__media--main" aria-hidden>
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="hero-banner__video hero-banner__video--sphere"
        src={HERO_SPHERE_SRC}
      />
      <div className="hero-banner__veil hero-banner__veil--main" />
    </div>
  );
}