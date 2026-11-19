import { Link, useRouterState } from "@tanstack/react-router";
import { scrollFrameSrc, SCROLL_FRAME_COUNT } from "@/lib/scroll-frames";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Logo } from "./Header";
import { services } from "@/lib/content";

export function Footer() {
  const isHome = useRouterState({ select: (s) => s.location.pathname === "/" });

  return (
    <footer
      id="site-footer"
      className={
        isHome
          ? "scroll-hero-footer relative z-10 mt-32 overflow-hidden border-t border-[var(--glass-border)]"
          : "relative mt-32 overflow-hidden border-t border-[var(--glass-border)] bg-gradient-to-b from-card/35 to-background"
      }
    >
      {isHome && (
        <div className="scroll-hero-footer__frame" aria-hidden>
          <img
            src={scrollFrameSrc(SCROLL_FRAME_COUNT - 1)}
            alt=""
            width={1280}
            height={720}
            className="scroll-hero-footer__img"
            decoding="async"
          />
          <div className="scroll-hero-footer__fade" />
        </div>
      )}
      <div className="glow-orb pointer-events-none absolute -bottom-40 left-1/2 z-[1] h-96 w-[60rem] -translate-x-1/2" />
      <div className="relative z-[2] mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-6">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">We engineer intelligent digital solutions through artificial intelligence, modern software development and innovative product experiences.</p>
          <p className="font-display mt-8 text-3xl text-muted-foreground/60"><em>Intelligence.</em> Engineering. Innovation.</p>
          <Button asChild size="sm" className="label-mono mt-6"><Link to="/contact">Start Your Project <ArrowRight /></Link></Button>
        </div>
        <div>
          <p className="label-mono text-foreground">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {([["/", "Home"], ["/about", "About Us"], ["/services", "Services"], ["/portfolio", "Our Work"], ["/technology", "Technology"], ["/contact", "Contact"]] as const).map(([to, l]) => (
              <li key={to}><Link to={to} className="hover:text-accent">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label-mono text-foreground">Services</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {services.map((s) => (
              <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-accent">{s.short}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label-mono text-foreground">Connect</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>hello@kraftic-ai.com</li>
            <li>Germany · Remote worldwide</li>
            <li>LinkedIn</li>
            <li>GitHub</li>
          </ul>
        </div>
      </div>
      <div className="relative z-[2] mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-4 border-t px-4 py-6 text-xs text-muted-foreground md:px-6">
        <p>© {new Date().getFullYear()} KRAFTIC-AI. All Rights Reserved.</p>
        <p className="flex gap-5"><span>Privacy Policy</span><span>Terms & Conditions</span><span>Cookie Policy</span></p>
      </div>
    </footer>
  );
}
