import terrain from "@/assets/terrain.jpg";

export function PageHero({ label, italic, title, text }: { label: string; italic?: string; title: string; text?: string }) {
  return (
    <section className="relative overflow-hidden pt-40 pb-24">
      <img src={terrain} alt="" width={1600} height={912} className="hero-zoom absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-fade" />
      <div className="grid-bg absolute inset-0" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <p className="rise label-mono inline-block rounded-sm border border-accent/40 bg-accent/10 px-3 py-1 text-accent">{label}</p>
        <h1 className="rise font-display mt-6 text-5xl leading-[1.02] md:text-7xl" style={{ animationDelay: "120ms" }}>
          {italic && <em className="text-shimmer not-italic">{italic} </em>}{title}
        </h1>
        {text && <p className="rise mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: "240ms" }}>{text}</p>}
      </div>
    </section>
  );
}
