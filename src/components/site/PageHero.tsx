import { PAGE_HERO_BG_SRC } from "@/lib/brand";

export function PageHero({ label, italic, title, text }: { label: string; italic?: string; title: string; text?: string }) {
  return (
    <section className="page-hero relative overflow-hidden border-b border-border/60 pt-24 pb-10 sm:pt-28 sm:pb-14 lg:pt-40 lg:pb-24">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        src={PAGE_HERO_BG_SRC}
        className="page-hero__art hero-zoom"
      />
      <div className="page-hero__scrim" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <p className="rise label-mono inline-block rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[0.6rem] text-accent sm:px-3.5 sm:text-[0.68rem] lg:px-4 lg:py-1.5 lg:text-xs">
          {label}
        </p>
        <h1
          className="rise frost-hero__title mt-3.5 max-w-4xl text-2xl leading-[1.04] sm:mt-4 sm:text-3xl md:text-4xl lg:mt-6 lg:text-6xl lg:leading-[0.98]"
          style={{ animationDelay: "120ms" }}
        >
          {italic && <span className="text-accent">{italic} </span>}
          {title}
        </h1>
        {text && (
          <p
            className="rise mt-3 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:mt-4 sm:text-sm md:text-base lg:mt-6 lg:text-lg"
            style={{ animationDelay: "220ms" }}
          >
            {text}
          </p>
        )}
      </div>
    </section>
  );
}