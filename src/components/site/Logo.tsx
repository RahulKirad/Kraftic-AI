import { Link } from "@tanstack/react-router";
import { LOGO_ALT, LOGO_NAV_SRC, LOGO_SRC } from "@/lib/brand";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "nav" | "footer";
  /** Hidden until first-visit intro overlay completes */
  introPending?: boolean;
  introReveal?: boolean;
  onNavigate?: () => void;
};

export function Logo({ className, variant = "nav", introPending, introReveal, onNavigate }: LogoProps) {
  const isNav = variant === "nav";

  return (
    <Link
      to="/"
      onClick={onNavigate}
      className={cn(
        "site-logo",
        isNav && "site-logo--nav active",
        variant === "footer" && "site-logo--footer",
        className,
      )}
    >
      <img
        src={isNav ? LOGO_NAV_SRC : LOGO_SRC}
        alt={LOGO_ALT}
        className={cn(
          "site-logo__img",
          isNav && "site-logo__img--settled",
          isNav && introPending && "site-logo__img--intro-pending",
          isNav && introReveal && "site-logo__img--intro-reveal",
        )}
        width={isNav ? 544 : 334}
        height={isNav ? 181 : 188}
        decoding="async"
        fetchPriority={isNav ? "high" : "auto"}
      />
    </Link>
  );
}

export { LOGO_ALT, LOGO_SRC };