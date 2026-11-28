import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { projects } from "@/lib/content";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Our Work | KRAFTIC-AI Portfolio" },
      { name: "description", content: "Real solutions, real applications, real engineering: digital products KRAFTIC-AI has worked on." },
      { property: "og:title", content: "Our Work | KRAFTIC-AI Portfolio" },
      { property: "og:description", content: "Real solutions, real applications, real engineering: digital products KRAFTIC-AI has worked on." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <>
      <PageHero
        label="Featured Projects"
        italic="Real Solutions."
        title="Real Applications. Real Engineering."
        text="We believe the best way to demonstrate our capabilities is through the digital products and applications we have worked on."
      />
      <section className="mx-auto max-w-6xl space-y-4 px-4 pt-10 sm:space-y-6 sm:px-6 sm:pt-14 lg:space-y-8 lg:pt-20">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 80}>
            <article className="frost-card grid grid-cols-1 items-start gap-4 p-4 sm:gap-6 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-8 lg:p-10">
              <div className="min-w-0">
                <p className="label-mono text-[0.6rem] leading-snug tracking-[0.08em] text-accent sm:text-[0.65rem] lg:text-[0.7rem] lg:tracking-[0.14em]">
                  0{i + 1} · {p.kind}
                </p>
                <h2 className="font-display mt-1.5 text-xl leading-tight text-foreground uppercase sm:text-2xl lg:mt-3 lg:text-4xl">
                  <Link to="/portfolio/$slug" params={{ slug: p.slug }} className="transition-colors hover:text-accent">
                    {p.name}
                  </Link>
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm lg:mt-4 lg:text-base">
                  {p.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5 lg:mt-6 lg:gap-2">
                  {p.focus.map((f) => (
                    <li
                      key={f}
                      className="rounded-full border border-border bg-background/55 px-2.5 py-0.5 text-[0.62rem] text-muted-foreground sm:px-3 sm:py-1 sm:text-[0.7rem] lg:text-xs"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap items-center gap-3 lg:mt-8 lg:gap-4">
                  <Link to="/portfolio/$slug" params={{ slug: p.slug }} className="frost-pill-cta px-4 py-1.5 text-[0.65rem] lg:px-6 lg:py-2.5 lg:text-xs">
                    Case Study <ArrowUpRight className="h-3 w-3 lg:h-3.5 lg:w-3.5" />
                  </Link>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label-mono inline-flex items-center gap-1 text-[0.6rem] text-muted-foreground transition-colors hover:text-accent lg:gap-1.5 lg:text-[0.7rem]"
                  >
                    Visit live site <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="min-w-0">
                <div className="frost-preview-bezel" aria-label={`Live preview of ${p.name}`}>
                  <iframe
                    src={p.url}
                    title={`${p.name} live preview`}
                    className="frost-preview-iframe"
                    loading="lazy"
                    tabIndex={-1}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 lg:mt-3">
                  <span className="label-mono min-w-0 truncate text-[0.58rem] text-muted-foreground lg:text-[0.7rem]">
                    {p.url.replace(/^https?:\/\//, "")}
                  </span>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label-mono inline-flex shrink-0 items-center gap-1 text-[0.58rem] text-accent transition-opacity hover:opacity-80 lg:text-[0.7rem]"
                  >
                    Open <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}
