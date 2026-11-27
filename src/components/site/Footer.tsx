import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { BrandEmblem } from "@/components/site/SideRail";
import { services } from "@/lib/content";

const exploreLinks = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Services"],
  ["/portfolio", "Our Work"],
  ["/technology", "Technology"],
  ["/contact", "Contact"],
] as const;

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="relative z-10 mt-28 overflow-hidden border-t border-border/70 bg-background/85 backdrop-blur-xl"
    >
      <div className="glow-orb pointer-events-none absolute -bottom-44 left-1/2 h-80 w-[52rem] -translate-x-1/2" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <BrandEmblem />
            <span className="font-display text-lg font-extrabold tracking-[0.14em] text-foreground uppercase">
              KRAFTIC-AI
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
            We engineer intelligent digital solutions through artificial intelligence, modern software development and innovative product experiences.
          </p>
          <Link to="/contact" className="frost-pill-cta mt-7 inline-flex items-center gap-2">
            Start Your Project <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div>
          <p className="label-mono text-accent">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {exploreLinks.map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="transition-colors hover:text-foreground">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label-mono text-accent">Services</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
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
          <p className="label-mono text-accent">Connect</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>hello@kraftic-ai.com</li>
            <li>Germany · Remote worldwide</li>
            <li>LinkedIn</li>
            <li>GitHub</li>
          </ul>
        </div>
      </div>
      <div className="relative mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-4 border-t border-border/60 px-6 py-6 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} KRAFTIC-AI. All Rights Reserved.</p>
        <p className="label-mono text-muted-foreground/75">Intelligence · Engineering · Innovation</p>
      </div>
    </footer>
  );
}
