import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { HeroParticlesBackground } from "@/components/site/HeroParticlesBackground";
import { Logo } from "@/components/site/Logo";
import { getFooterParticlesConfig } from "@/lib/hero-particles-config";
import { services } from "@/lib/content";

const exploreLinks = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Services"],
  ["/portfolio", "Our Work"],
  ["/contact", "Contact"],
] as const;

/* Shared, scaled-down-below-laptop typography for the link columns */
const colLabel = "label-mono text-[0.58rem] text-accent sm:text-[0.62rem] lg:text-xs";
const colList =
  "mt-2 space-y-1.5 text-[0.68rem] leading-snug text-muted-foreground [overflow-wrap:anywhere] sm:mt-3 sm:space-y-2 sm:text-xs lg:mt-4 lg:space-y-2.5 lg:text-sm";

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="relative z-10 mt-14 overflow-hidden border-t border-border/70 bg-background/85 backdrop-blur-xl sm:mt-20 lg:mt-28"
    >
      <div className="glow-orb pointer-events-none absolute -bottom-44 left-1/2 h-80 w-[52rem] -translate-x-1/2" />
      <HeroParticlesBackground
        frameClassName="footer-data-particles"
        idPrefix="footer-particles"
        getConfig={getFooterParticlesConfig}
      />
      {/* Same 4-column laptop layout on every size; on phones the brand block spans the full row above the 3 link columns */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-3 gap-x-4 gap-y-6 px-4 pt-10 pb-4 sm:grid-cols-[1.5fr_1fr_1fr_1fr] sm:gap-x-6 sm:px-6 sm:pt-14 lg:gap-12 lg:pt-20 lg:pb-6">
        <div className="col-span-3 sm:col-span-1">
          <div className="flex items-center justify-between gap-3 sm:block">
            <Logo variant="footer" />
            <Link
              to="/contact"
              className="frost-pill-cta site-footer__cta inline-flex items-center gap-1.5 sm:hidden"
            >
              Start Your Project <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
          <p className="mt-3 max-w-xs text-[0.7rem] leading-relaxed text-muted-foreground sm:mt-4 sm:text-xs lg:mt-5 lg:text-sm">
            We engineer intelligent digital solutions through artificial intelligence, modern software development and innovative product experiences.
          </p>
          <Link
            to="/contact"
            className="frost-pill-cta site-footer__cta mt-5 hidden items-center gap-1.5 sm:inline-flex lg:mt-7 lg:gap-2"
          >
            Start Your Project <ArrowUpRight className="h-3 w-3 lg:h-3.5 lg:w-3.5" />
          </Link>
        </div>
        <div>
          <p className={colLabel}>Explore</p>
          <ul className={colList}>
            {exploreLinks.map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="transition-colors hover:text-foreground">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={colLabel}>Services</p>
          <ul className={colList}>
            {services.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="transition-colors hover:text-foreground">
                  {s.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={colLabel}>Connect</p>
          <ul className={colList}>
            <li>
              <a href="mailto:rahulkirad2@gmail.com" className="transition-colors hover:text-foreground">
                rahulkirad2@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+919028560335" className="transition-colors hover:text-foreground">
                9028560335
              </a>
            </li>
            <li>Ganga Millennia, near The Bishop&apos;s School, Kad Nagar, Undri, Pune, Maharashtra 411060, India</li>
            <li>LinkedIn</li>
            <li>GitHub</li>
          </ul>
        </div>
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-3 border-t border-border/60 px-4 py-3 text-[0.62rem] text-muted-foreground sm:px-6 sm:py-4 sm:text-[0.68rem] lg:gap-4 lg:py-6 lg:text-xs">
        <p>© {new Date().getFullYear()} KRAFTIC-AI. All Rights Reserved.</p>
        <p className="label-mono text-right text-[0.55rem] text-muted-foreground/75 sm:text-[0.6rem] lg:text-xs">Intelligence · Engineering · Innovation</p>
      </div>
    </footer>
  );
}
