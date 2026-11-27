import { Link } from "@tanstack/react-router";
import { Briefcase, Cpu, Layers, SlidersHorizontal, Terminal } from "lucide-react";
import { KMarkHomeLink } from "@/components/site/KMarkHomeLink";
import { cn } from "@/lib/utils";

const railItems = [
  { to: "/", label: "Overview", icon: Cpu, exact: true },
  { to: "/services", label: "Services", icon: Layers, exact: false },
  { to: "/portfolio", label: "Projects", icon: Briefcase, exact: false },
  { to: "/technology", label: "Technology", icon: Terminal, exact: false },
] as const;

export function BrandEmblem({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_24px_color-mix(in_oklab,var(--glow)_40%,transparent)] transition-transform duration-300 hover:scale-105",
        className,
      )}
    >
      <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M9 7h4.2v7.2L20.4 7H25l-7.8 8.3L25.5 25h-4.9l-6.4-7.6-1 1.1V25H9V7Z"
          fill="currentColor"
        />
        <circle cx="24.5" cy="9.5" r="2" fill="var(--accent)" />
      </svg>
    </span>
  );
}

export function SideRail() {
  return (
    <aside
      aria-label="Workspace navigation"
      className="fixed inset-y-0 left-0 z-50 hidden w-[74px] flex-col items-center justify-between border-r border-border/70 bg-background/85 py-6 backdrop-blur-xl lg:flex"
    >
      <KMarkHomeLink className="side-rail__home" markClassName="side-rail__mark k-mark-home__img--rail" />

      <nav className="flex flex-col items-center gap-4" aria-label="Quick sections">
        {railItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-label={item.label}
              title={item.label}
              activeOptions={item.exact ? { exact: true } : { exact: false }}
              className="frost-rail-btn"
              activeProps={{ className: "frost-rail-btn frost-rail-btn--active" }}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
            </Link>
          );
        })}
      </nav>

      <Link
        to="/contact"
        aria-label="Project inquiry"
        title="Start a Project"
        className="frost-rail-btn"
        activeProps={{ className: "frost-rail-btn frost-rail-btn--active" }}
      >
        <SlidersHorizontal className="h-[18px] w-[18px]" strokeWidth={1.7} />
      </Link>
    </aside>
  );
}