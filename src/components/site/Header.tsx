import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Work" },
  { to: "/technology", label: "Technology" },
  { to: "/contact", label: "Contact" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="relative grid h-8 w-8 place-items-center rounded-xl border border-[var(--glass-border)] bg-primary/15 shadow-[var(--shadow-glow)]">
        <span className="h-3 w-1.5 rounded-[1px] bg-primary pulse-dot" />
      </span>
      <span className="font-mono text-sm font-semibold tracking-[0.18em]">KRAFTIC<span className="text-primary">-AI</span></span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={cn(
          "mx-auto flex w-full max-w-6xl items-center justify-between rounded-2xl border px-4 py-2.5 backdrop-blur-2xl transition-all duration-500 md:px-6",
          scrolled
            ? "border-[var(--glass-border)] bg-card/55 shadow-[var(--shadow-blue)]"
            : "border-transparent bg-card/25",
        )}
      >
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="label-mono rounded-full px-3.5 py-1.5 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground" activeProps={{ className: "text-foreground bg-primary/15 ring-1 ring-[var(--glass-border)]" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle className="hidden sm:inline-flex" />
          <Button asChild size="sm" className="label-mono hidden md:inline-flex">
            <Link to="/contact">Start a Project <ArrowRight /></Link>
          </Button>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <div className="rise mx-auto mt-2 flex max-w-6xl flex-col rounded-2xl border border-[var(--glass-border)] bg-card/75 p-3 backdrop-blur-2xl md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="label-mono px-3 py-3 text-muted-foreground hover:text-foreground">{n.label}</Link>
          ))}
          <div className="mt-2 flex items-center gap-2">
            <ThemeToggle />
            <Button asChild className="flex-1"><Link to="/contact" onClick={() => setOpen(false)}>Start a Project</Link></Button>
          </div>
        </div>
      )}
    </header>
  );
}
