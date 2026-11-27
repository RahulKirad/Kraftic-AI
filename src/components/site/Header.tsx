import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandEmblem } from "@/components/site/SideRail";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";

const topNavLinks = [
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Projects" },
  { to: "/technology", label: "Technology" },
  { to: "/about", label: "About" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300 lg:left-[74px]",
        scrolled
          ? "border-b border-border/70 bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="flex h-20 items-center justify-between px-5 sm:px-8 lg:px-14">
        <Link to="/" className="flex items-center gap-3 lg:hidden" aria-label="KRAFTIC-AI Home">
          <BrandEmblem className="h-9 w-9" />
          <span className="font-display text-sm font-extrabold tracking-[0.14em] text-foreground uppercase">
            KRAFTIC-AI
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {topNavLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="frost-nav-link"
              activeProps={{ className: "frost-nav-link frost-nav-link--active" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="frost-pill-cta hidden sm:inline-flex">
            Start a Project
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="frost-rail-btn lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-4 mb-4 rounded-2xl border border-border bg-card/95 p-5 shadow-2xl backdrop-blur-2xl lg:hidden">
          <div className="flex flex-col gap-1">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              activeOptions={{ exact: true }}
              className="rounded-lg px-3 py-2.5 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:bg-foreground/5 hover:text-foreground"
              activeProps={{ className: "rounded-lg bg-foreground/10 px-3 py-2.5 text-xs font-semibold tracking-[0.2em] text-foreground uppercase" }}
            >
              Home
            </Link>
            {topNavLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:bg-foreground/5 hover:text-foreground"
                activeProps={{ className: "rounded-lg bg-foreground/10 px-3 py-2.5 text-xs font-semibold tracking-[0.2em] text-foreground uppercase" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <p className="label-mono mt-4 mb-2 px-3 text-accent">Capabilities</p>
          <div className="grid grid-cols-2 gap-1">
            {services.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
              >
                {s.short}
              </Link>
            ))}
          </div>
          <div className="mt-4 border-t border-border/60 pt-4">
            <Link to="/contact" onClick={() => setOpen(false)} className="frost-pill-cta w-full justify-center">
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}