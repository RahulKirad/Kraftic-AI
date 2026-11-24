import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { HeroParticlesBackground } from "@/components/site/HeroParticlesBackground";
import { FEATURE_ICONS, HERO_FIGURE_SRC, HERO_FLOAT_AVATAR_SRC } from "@/lib/brand";

const featureCards = [
  {
    iconSrc: FEATURE_ICONS.ai,
    title: "AI-Powered Solutions",
    text: "Transform workflows with advanced AI engineering built for measurable business outcomes.",
  },
  {
    iconSrc: FEATURE_ICONS.feedback,
    title: "Instant Feedback & Suggestions",
    text: "Receive live guidance, reviews and smart recommendations across every step of delivery.",
  },
  {
    iconSrc: FEATURE_ICONS.customization,
    title: "Full Customization",
    text: "Tailor services, automation and interfaces to match your brand and engineering goals.",
  },
  {
    iconSrc: FEATURE_ICONS.engineering,
    title: "Software Engineering",
    text: "Build reliable, scalable platforms with modern full-stack architecture and clean deployment.",
  },
  {
    iconSrc: FEATURE_ICONS.design,
    title: "Design Assistance",
    text: "Intelligent layout, component and UX suggestions aligned with your product vision.",
  },
  {
    iconSrc: FEATURE_ICONS.scalable,
    title: "Responsive & Scalable",
    text: "Ship experiences that perform beautifully on every device and grow with your traffic.",
  },
] as const;

export function HomeArtVerseHero() {
  return (
    <section className="av-hero av-hero--merged relative overflow-x-clip pt-[calc(5.25rem+env(safe-area-inset-top,0px))] pb-4 sm:pb-5 md:pt-[6.75rem] lg:pt-28 md:pb-6 lg:pb-8">
      <div className="av-hero__mesh av-hero__mesh--merged" aria-hidden />
      <HeroParticlesBackground />
      <div className="av-hero__backlight" aria-hidden />

      <SiteContainer className="av-hero__container relative z-10 max-w-[min(100rem,100%)]">
        <div className="av-hero__merged">
          <div className="av-hero__intro">
            <div className="av-hero__copy">
              <h1 className="av-hero__title">
                <span className="av-hero__title-line av-hero__title-light">Engineering Beyond</span>
                <span className="av-hero__title-line av-hero__title-light">Imagination with</span>
                <span className="av-hero__title-line av-hero__title-bold">KRAFTIC-AI</span>
              </h1>
              <p className="av-hero__lead">
                Experience an engineering revolution where imagination meets the incredible power of artificial
                intelligence.
              </p>
              <Button asChild size="lg" className="av-hero__cta rounded-full">
                <Link to="/contact">Let&apos;s Start Your Project</Link>
              </Button>
            </div>
            <img
              className="av-hero__figure-img"
              src={HERO_FIGURE_SRC}
              alt=""
              width={1113}
              height={1413}
              decoding="async"
              fetchPriority="high"
            />
          </div>

          <div className="av-hero__figure-glow" aria-hidden />

          <aside className="av-hero__aside">
            <div className="av-hero__stats">
              <div className="av-hero__stat">
                <div className="av-hero__stat-copy">
                  <p className="av-hero__stat-value">50+</p>
                  <p className="av-hero__stat-label">Engineering Capabilities</p>
                </div>
                <span className="av-hero__stat-bar" aria-hidden />
              </div>
              <div className="av-hero__stat">
                <div className="av-hero__stat-copy">
                  <p className="av-hero__stat-value">7-Step</p>
                  <p className="av-hero__stat-label">Delivery Framework</p>
                </div>
                <span className="av-hero__stat-bar" aria-hidden />
              </div>

            <Link to="/portfolio" className="av-hero__float-card" aria-label="Our recent work with clients">
              <span className="av-hero__float-avatar-wrap">
                <img
                  className="av-hero__float-avatar"
                  src={HERO_FLOAT_AVATAR_SRC}
                  alt=""
                  width={512}
                  height={512}
                  decoding="async"
                />
              </span>
              <p className="av-hero__float-title">
                Our recent work with clients
              </p>
              <span className="av-hero__float-arrow" aria-hidden>
                <ArrowUpRight className="h-[1.05rem] w-[1.05rem]" strokeWidth={2.25} />
              </span>
            </Link>
            </div>
          </aside>

          <div className="av-hero__features">
            <div className="av-hero__features-glow" aria-hidden />
            <header className="av-hero__features-head">
              <h2 className="av-below__title">
                <span className="av-below__title-light">Discover </span>
                <span className="av-below__title-bold">the Power</span>
                <span className="av-below__title-light"> of </span>
                <span className="av-below__title-bold av-below__title-brand">KRAFTIC-AI</span>
              </h2>
              <p className="av-below__tagline">Revolutionize Your Engineering Process</p>
            </header>
            <div className="av-feature-grid">
              {featureCards.map(({ iconSrc, title, text }, i) => (
                <Reveal key={title} delay={i * 55} className="av-feature-card">
                  <div className="av-feature-card__icon-wrap" aria-hidden>
                    <img
                      className="av-feature-card__icon-img"
                      src={iconSrc}
                      alt=""
                      width={512}
                      height={512}
                      decoding="async"
                      loading={i < 3 ? "eager" : "lazy"}
                    />
                  </div>
                  <h3 className="av-feature-card__title">{title}</h3>
                  <p className="av-feature-card__text">{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}