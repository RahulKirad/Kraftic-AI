import frostHero from "@/assets/frost-hero.jpg";

export function PageHero({ label, italic, title, text }: { label: string; italic?: string; title: string; text?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-border/60 pt-36 pb-20 sm:pt-40 sm:pb-24">
      <img
        src={frostHero}
        alt=""
        width={1672}
        height={941}
        className="hero-zoom absolute inset-0 h-full w-full object-cover object-right opacity-45"
      />
      <div className="frost-hero__veil" aria-hidden="true" />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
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
