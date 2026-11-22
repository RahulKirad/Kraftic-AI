import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/Logo";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";

const primaryNavLinks = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Features" },
  { to: "/portfolio", label: "Projects" },
] as const;

const mobileNavLinks = [
  { to: "/", label: "Home", exact: true },
  ...primaryNavLinks,
  { to: "/technology", label: "Technology" },
] as const;

const navLinkClass =
  "site-nav-link inline-flex items-center justify-center px-3 py-2 transition-colors sm:px-4";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header className="site-header site-header--artverse fixed inset-x-0 top-0 z-50">
      <div className={cn("site-header__bar", scrolled && "site-header__bar--scrolled")}>
        <div className="site-header__inner">
          <Logo variant="nav" />

          <nav className="site-header__nav hidden lg:flex" aria-label="Primary">
            {primaryNavLinks.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={navLinkClass}
                activeProps={{ className: cn(navLinkClass, "site-nav-link--active") }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="site-header__actions">
            <ThemeToggle className="site-nav-theme hidden sm:inline-flex" />
            <Button asChild variant="outline" size="sm" className="site-nav-cta hidden md:inline-flex">
              <Link to="/contact">Contact</Link>
            </Button>
            <button
              type="button"
              className="site-nav-menu-btn lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="site-header__mobile rise mx-4 mt-0 p-4 lg:hidden">
          {mobileNavLinks.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              onClick={() => setOpen(false)}
              className="site-nav-mobile-link"
              activeOptions={"exact" in n && n.exact ? { exact: true } : undefined}
              activeProps={{ className: "site-nav-mobile-link site-nav-mobile-link--active" }}
            >
              {n.label}
            </Link>
          ))}
          <p className="site-nav-mobile-eyebrow mt-3 px-3">Services</p>
          {services.map((s) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              onClick={() => setOpen(false)}
              className="site-nav-mobile-link text-sm"
            >
              {s.short}
            </Link>
          ))}
          <div className="mt-4 flex items-center gap-2 border-t border-border/40 pt-4">
            <ThemeToggle className="site-nav-theme" />
            <Button asChild variant="outline" className="site-nav-cta flex-1">
              <Link to="/contact" onClick={() => setOpen(false)}>
                Contact
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}