import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared horizontal rails — matches header `max-w-6xl` + padding. */
export function SiteContainer({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-6xl px-4 md:px-6", className)}>{children}</Tag>
  );
}