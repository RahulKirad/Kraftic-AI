import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Wraps primary CTAs with a moving shine sweep on hover. */
export function ShineWrap({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("shine-wrap inline-flex", className)}>{children}</span>;
}