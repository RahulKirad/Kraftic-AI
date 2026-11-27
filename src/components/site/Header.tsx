import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { KMarkHomeLink } from "@/components/site/KMarkHomeLink";
import { ThemeToggle } from "@/components/site/ThemeToggle";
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
        "site-header fixed inset-x-0 top-0 z-40 transition-all duration-300 lg:left-[74px]",
        scrolled
          ? "border-b border-border/70 bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="flex h-14 items-center justify-between gap-4 px-4 sm:h-[3.75rem] sm:gap-5 sm:px-6 lg:px-14">
        <div className="flex min-w-0 flex-1 items-center gap-5 sm:gap-7 lg:gap-10">
          <KMarkHomeLink
            className="shrink-0 lg:hidden"
            markClassName="k-mark-home__img--header"
          />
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
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <ThemeToggle className="hidden sm:inline-flex" />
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
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/60 pt-4">
            <ThemeToggle />
            <Link to="/contact" onClick={() => setOpen(false)} className="frost-pill-cta flex-1 justify-center">
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}