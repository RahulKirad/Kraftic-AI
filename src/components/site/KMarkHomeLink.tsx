import { Link } from "@tanstack/react-router";
import { KRAFTIC_K_MARK_SRC, LOGO_ALT } from "@/lib/brand";
import { cn } from "@/lib/utils";

type KMarkHomeLinkProps = {
  className?: string;
  markClassName?: string;
};

export function KMarkHomeLink({ className, markClassName }: KMarkHomeLinkProps) {
  return (
    <Link
      to="/"
      aria-label={`${LOGO_ALT} Home`}
      className={cn("k-mark-home focus-visible:outline-none", className)}
    >
      <img
        src={KRAFTIC_K_MARK_SRC}
        alt=""
        width={419}
        height={355}
        decoding="async"
        fetchPriority="high"
        className={cn("k-mark-home__img", markClassName)}
      />
    </Link>
  );
}