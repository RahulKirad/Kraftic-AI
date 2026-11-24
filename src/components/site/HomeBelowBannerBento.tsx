import { Link } from "@tanstack/react-router";
import { Brain, Cog, Globe, Plus } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";

type AdvantageCard = {
  title: string;
  to: string;
  icon: LucideIcon;
  bullets: string[];
};

const advantages: AdvantageCard[] = [
  {
    title: "AI Engineering Solutions",
    to: "/services",
    icon: Cog,
    bullets: [
      "Production-ready AI models and automation pipelines.",
      "Scalable APIs, data flows, and cloud-native deployment.",
      "Outcomes tied to speed, accuracy, and business KPIs.",
    ],
  },
  {
    title: "Mobile & Social Experiences",
    to: "/services",
    icon: Brain,
    bullets: [
      "Cross-platform apps with native feel and social-ready UX.",
      "Real-time features, auth, and growth analytics built in.",
      "Launch support from prototype through store release.",
    ],
  },
  {
    title: "Brand & Web Systems",
    to: "/portfolio",
    icon: Globe,
    bullets: [
      "Logo, identity, and design systems that stay consistent.",
      "High-impact marketing and product sites that convert.",
      "Eye-catching experiences optimized for every screen size.",
    ],
  },
];

function AdvantageGlassCard({ card, delay }: { card: AdvantageCard; delay: number }) {
  const Icon = card.icon;

  return (
    <Reveal delay={delay} className="home-delivery-adv">
      <Link to={card.to} className="home-delivery-adv__card">
        <span className="home-delivery-adv__icon" aria-hidden>
          <Icon className="home-delivery-adv__icon-svg" strokeWidth={1.85} />
        </span>
        <h3 className="home-delivery-adv__title">{card.title}</h3>
        <ul className="home-delivery-adv__list">
          {card.bullets.map((line) => (
            <li key={line} className="home-delivery-adv__item">
              <span className="home-delivery-adv__plus" aria-hidden>
                <Plus className="h-3 w-3" strokeWidth={2.5} />
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </Link>
    </Reveal>
  );
}

export function HomeBelowBannerBento() {
  return (
    <section className="home-delivery-bento home-landing-section relative z-10 pb-5 sm:pb-7 md:pb-9">
      <SiteContainer className="av-bento-container max-w-[min(100rem,100%)]">
        <div className="home-delivery-panel">
          <div className="home-delivery-panel__bg" aria-hidden />
          <div className="home-delivery-panel__veil" aria-hidden />
          <div className="home-delivery-panel__scallop" aria-hidden />

          <header className="home-delivery-panel__head">
            <h2 className="home-delivery-panel__title">
              <span className="home-delivery-panel__title-main">Explore What We</span>
              <span className="home-delivery-panel__title-accent"> Deliver</span>
            </h2>
            <p className="home-delivery-panel__tagline">
              Product engineering, brand systems, and launch-ready experiences from one team.
            </p>
          </header>

          <div className="home-delivery-adv-grid">
            {advantages.map((card, i) => (
              <AdvantageGlassCard key={card.title} card={card} delay={i * 90} />
            ))}
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}