import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Reveal({ children, className, delay = 0, as: Tag = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "section" | "li" | "article" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    // @ts-expect-error polymorphic ref
    <Tag ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>{children}</Tag>
  );
}

export function SectionHead({ label, title, italic, text, center, compact, modest }: { label?: string; title: string; italic?: string; text?: string; center?: boolean; compact?: boolean; modest?: boolean }) {
  return (
    <Reveal className={cn("max-w-3xl", center && "mx-auto text-center")}>
      {label && <p className={cn("label-mono text-accent", compact && "text-[0.58rem] lg:text-xs", modest && "text-[0.62rem] lg:text-[0.7rem]", !compact && !modest && "text-[0.62rem] sm:text-[0.68rem] lg:text-xs")}>{label}</p>}
      <h2 className={cn(
        "font-display leading-[1.05] tracking-tight text-foreground uppercase",
        compact ? "mt-1 text-[0.78rem] leading-tight sm:text-[0.85rem] lg:mt-3 lg:text-3xl lg:leading-[1.05]" : modest ? "mt-2 text-xl leading-tight sm:text-2xl lg:mt-4 lg:text-5xl lg:leading-[1.02]" : "mt-2 text-xl leading-tight sm:text-2xl md:text-3xl lg:mt-4 lg:text-5xl lg:leading-[1.02]",
      )}>
        {italic && <span className="text-accent">{italic} </span>}
        {title}
      </h2>
      {text && <p className={cn("leading-relaxed text-muted-foreground", compact ? "mt-1.5 text-[0.65rem] leading-snug sm:text-[0.7rem] lg:mt-3 lg:text-base" : "mt-3 text-sm sm:text-base lg:mt-5 lg:text-lg")}>{text}</p>}
    </Reveal>
  );
}
