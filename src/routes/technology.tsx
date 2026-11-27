import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { stack } from "@/lib/content";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: [
      { title: "Technology | KRAFTIC-AI" },
      { name: "description", content: "Stack and engineering capabilities across AI, full-stack, design and cloud." },
    ],
  }),
  component: TechnologyPage,
});

function TechnologyPage() {
  return (
    <>
      <PageHero label="Technology" italic="Stack" title="Modern, Production-Ready." text="Frameworks and platforms we use to build intelligent, scalable products." />
      <SiteContainer as="section" className="grid gap-4 py-16 sm:grid-cols-2 lg:grid-cols-3 sm:py-24">
        {stack.map(([title, items], i) => (
          <Reveal key={title} delay={i * 35} className="frost-card p-7">
            <h2 className="font-display text-lg text-foreground uppercase">{title}</h2>
            <ul className="mt-4 space-y-2">
              {items.map((item) => (
                <li key={item} className="text-sm text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </SiteContainer>
    </>
  );
}