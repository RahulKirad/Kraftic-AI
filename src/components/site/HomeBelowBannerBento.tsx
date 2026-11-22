import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { FEATURE_ICONS, HERO_FIGURE_SRC } from "@/lib/brand";

type BentoCell = {
  title: string;
  to: string;
  variant: "primary" | "default";
  area: "tall" | "top-a" | "top-b" | "wide";
  imageSrc: string;
  mediaTint?: "sky" | "ice" | "mint";
  imageFit?: "cover" | "contain";
};

const cells: BentoCell[] = [
  {
    area: "tall",
    title: "AI Engineering Solutions",
    to: "/services",
    variant: "primary",
    imageSrc: HERO_FIGURE_SRC,
    imageFit: "contain",
  },
  {
    area: "top-a",
    title: "Mobile & Social Experiences",
    to: "/services",
    variant: "default",
    imageSrc: FEATURE_ICONS.scalable,
    mediaTint: "sky",
    imageFit: "contain",
  },
  {
    area: "top-b",
    title: "Logo & Brand Systems",
    to: "/portfolio",
    variant: "default",
    imageSrc: FEATURE_ICONS.customization,
    mediaTint: "ice",
    imageFit: "contain",
  },
  {
    area: "wide",
    title: "Eye-catching Web Experiences",
    to: "/portfolio",
    variant: "default",
    imageSrc: FEATURE_ICONS.engineering,
    mediaTint: "mint",
    imageFit: "contain",
  },
];

function BentoArrow({ variant }: { variant: "primary" | "default" }) {
  return (
    <span
      className={
        variant === "primary" ? "av-bento-card__arrow av-bento-card__arrow--primary" : "av-bento-card__arrow"
      }
      aria-hidden
    >
      <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
    </span>
  );
}

function BentoCard({ cell, delay }: { cell: BentoCell; delay: number }) {
  const areaClass =
    cell.area === "tall"
      ? "av-bento-card--tall"
      : cell.area === "wide"
        ? "av-bento-card--wide"
        : cell.area === "top-a"
          ? "av-bento-card--top-a"
          : "av-bento-card--top-b";

  return (
    <Reveal delay={delay} className={`av-bento-card ${areaClass}`}>
      <Link to={cell.to} className="av-bento-card__link">
        <div
          className={`av-bento-card__media ${cell.mediaTint ? `av-bento-card__media--${cell.mediaTint}` : ""} ${cell.imageFit === "contain" ? "av-bento-card__media--contain" : ""}`}
        >
          <img
            className={`av-bento-card__img ${cell.area === "tall" ? "av-bento-card__img--hero" : ""}`}
            src={cell.imageSrc}
            alt=""
            width={512}
            height={512}
            decoding="async"
            loading="lazy"
          />
        </div>
        <div className="av-bento-card__foot">
          <span className="av-bento-card__title">{cell.title}</span>
          <BentoArrow variant={cell.variant} />
        </div>
      </Link>
    </Reveal>
  );
}

export function HomeBelowBannerBento() {
  return (
    <section className="home-delivery-bento home-landing-section relative z-10 pb-5 sm:pb-7 md:pb-9">
      <SiteContainer className="av-bento-container max-w-[min(100rem,100%)]">
        <header className="av-bento-section-head">
          <h2 className="av-below__title">
            <span className="av-below__title-light">Explore </span>
            <span className="av-below__title-bold">What We</span>
            <span className="av-below__title-light"> Deliver</span>
          </h2>
          <p className="av-below__tagline">
            Product engineering, brand systems, and launch-ready experiences from one team.
          </p>
        </header>
        <div className="av-bento-grid">
          {cells.map((cell, i) => (
            <BentoCard key={cell.area} cell={cell} delay={i * 70} />
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}