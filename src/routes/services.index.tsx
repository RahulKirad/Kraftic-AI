import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { services } from "@/lib/content";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services | KRAFTIC-AI" },
      { name: "description", content: "AI development, software engineering, SaaS, UI/UX design, e-commerce and cloud deployment services by KRAFTIC-AI." },
      { property: "og:title", content: "Services | KRAFTIC-AI" },
      { property: "og:description", content: "AI development, software engineering, SaaS, UI/UX design, e-commerce and cloud deployment services by KRAFTIC-AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero label="Services" italic="Technology" title="Built Around Your Ambition." text="From custom AI applications and enterprise software to intelligent automation and modern digital platforms, we take ideas from concept to production." />
      <section className="mx-auto max-w-6xl divide-y border-y px-6">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={i * 50}>
            <Link to="/services/$slug" params={{ slug: s.slug }} className="group grid items-center gap-4 py-10 md:grid-cols-[80px_1fr_1.2fr_40px]">
              <span className="label-mono text-accent">0{i + 1}</span>
              <h2 className="font-display text-3xl transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">{s.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.intro}</p>
              <ArrowUpRight className="h-6 w-6 text-muted-foreground transition-all group-hover:rotate-45 group-hover:text-accent" />
            </Link>
          </Reveal>
        ))}
      </section>
    </>
  );
}
