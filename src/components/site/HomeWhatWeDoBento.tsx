import { Link } from "@tanstack/react-router";
import { Brain, Code2, PenTool, ShoppingBag } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { FEATURE_ICONS, HERO_FIGURE_SRC } from "@/lib/brand";
import { whatWeDo } from "@/lib/content";

const serviceIcons: LucideIcon[] = [Brain, Code2, PenTool, ShoppingBag];
const topServices = whatWeDo.slice(0, 4);

type WwdBentoCell =
  | { kind: "image"; imageSrc: string; imageFit?: "cover" | "contain"; imageBg?: "dark" | "light" }
  | {
      kind: "service";
      slug: string;
      title: string;
      text: string;
      Icon: LucideIcon;
      spotlight?: boolean;
    };

const wwdBentoCells: WwdBentoCell[] = [
  { kind: "image", imageSrc: HERO_FIGURE_SRC, imageFit: "cover" },
  {
    kind: "service",
    slug: topServices[0].slug,
    title: topServices[0].t,
    text: topServices[0].d,
    Icon: serviceIcons[0],
    spotlight: true,
  },
  {
    kind: "service",
    slug: topServices[1].slug,
    title: topServices[1].t,
    text: topServices[1].d,
    Icon: serviceIcons[1],
  },
  {
    kind: "service",
    slug: topServices[2].slug,
    title: topServices[2].t,
    text: topServices[2].d,
    Icon: serviceIcons[2],
  },
  {
    kind: "service",
    slug: topServices[3].slug,
    title: topServices[3].t,
    text: topServices[3].d,
    Icon: serviceIcons[3],
  },
  {
    kind: "image",
    imageSrc: FEATURE_ICONS.scalable,
    imageFit: "contain",
    imageBg: "light",
  },
];

export function HomeWhatWeDoBento() {
  return (
    <section className="what-we-do-bento-wrap home-landing-section w-full">
      <SiteContainer as="div" className="what-we-do-bento py-12 sm:py-16 md:py-24">
        <header className="wwd-bento-head">
          <p className="wwd-bento-label">What We Do</p>
          <h2 className="wwd-bento-title">
            Technology Built Around <span className="wwd-bento-title-accent">Your Ambition.</span>
          </h2>
          <p className="wwd-bento-sub">
            We help businesses identify opportunities, develop digital strategies and build technology that creates
            measurable value.
          </p>
        </header>

        <div className="wwd-bento-grid">
          {wwdBentoCells.map((cell, i) => {
            if (cell.kind === "image") {
              return (
                <Reveal key={`wwd-img-${i}`} delay={i * 55} className="wwd-bento-cell">
                  <div
                    className={`wwd-bento-card wwd-bento-card--image ${cell.imageBg === "light" ? "wwd-bento-card--image-light" : ""}`}
                  >
                    <img
                      className={`wwd-bento-card__photo ${cell.imageFit === "contain" ? "wwd-bento-card__photo--contain" : ""}`}
                      src={cell.imageSrc}
                      alt=""
                      width={512}
                      height={512}
                      decoding="async"
                      loading="lazy"
                    />
                  </div>
                </Reveal>
              );
            }

            const { Icon } = cell;
            return (
              <Reveal key={cell.slug} delay={i * 55} className="wwd-bento-cell">
                <Link
                  to="/services/$slug"
                  params={{ slug: cell.slug }}
                  className={`wwd-bento-card wwd-bento-card--service ${cell.spotlight ? "wwd-bento-card--spotlight" : ""}`}
                >
                  <span className="wwd-bento-card__icon" aria-hidden>
                    <Icon className="wwd-bento-card__icon-svg" strokeWidth={1.75} />
                  </span>
                  <h3 className="wwd-bento-card__title">{cell.title}</h3>
                  <p className="wwd-bento-card__text">{cell.text}</p>
                  <span className="wwd-bento-card__details">View details</span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="wwd-bento-cta-wrap">
          <Button asChild size="lg" className="wwd-bento-explore">
            <Link to="/services">Explore all</Link>
          </Button>
        </div>
      </SiteContainer>
    </section>
  );
}