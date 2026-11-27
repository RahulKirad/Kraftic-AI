import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { services } from "@/lib/content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | KRAFTIC-AI" },
      { name: "description", content: "AI development, software engineering, design, SaaS and cloud services from KRAFTIC-AI." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        italic="Intelligence"
        title="Engineered for Production."
        text="From generative AI and full-stack platforms to design systems and cloud deployment — end-to-end delivery."
      />
      <SiteContainer as="section" className="py-16 sm:py-24">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 40}>
              <Link to="/services/$slug" params={{ slug: s.slug }} className="frost-card group flex h-full flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="label-mono text-accent">{s.short}</span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-accent" />
                </div>
                <h2 className="font-display mt-5 text-xl text-foreground uppercase">{s.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.headline}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </SiteContainer>
    </>
  );
}