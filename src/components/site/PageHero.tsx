import { PAGE_HERO_BG_SRC } from "@/lib/brand";

export function PageHero({ label, italic, title, text }: { label: string; italic?: string; title: string; text?: string }) {
  return (
    <section className="page-hero relative overflow-hidden border-b border-border/60 pt-36 pb-20 sm:pt-40 sm:pb-24">
      <img
        src={PAGE_HERO_BG_SRC}
        alt=""
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="page-hero__art hero-zoom"
      />
      <div className="page-hero__scrim" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <p className="rise label-mono inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-accent">
          {label}
        </p>
        <h1 className="rise frost-hero__title mt-6 max-w-4xl text-4xl leading-[0.98] sm:text-5xl md:text-6xl" style={{ animationDelay: "120ms" }}>
          {italic && <span className="text-accent">{italic} </span>}
          {title}
        </h1>
        {text && (
          <p className="rise mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg" style={{ animationDelay: "220ms" }}>
            {text}
          </p>
        )}
      </div>
    </section>
  );
}