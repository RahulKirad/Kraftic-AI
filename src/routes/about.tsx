import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";
import { faqs, values, whyUs } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | KRAFTIC-AI" },
      { name: "description", content: "About KRAFTIC-AI — engineering intelligence from discovery through deployment." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        italic="KRAFTIC-AI"
        title="Engineering Intelligence, End to End."
        text="We partner with startups and enterprises to design, build and deploy AI-powered software with craftsmanship and clarity."
      />
      <SiteContainer as="section" className="space-y-16 py-16 sm:py-24">
        <div>
          <h2 className="font-display text-2xl text-foreground uppercase">Why work with us</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {whyUs.map(([title, desc], i) => (
              <Reveal key={title} delay={i * 30} className="frost-card p-6">
                <h3 className="font-display text-lg text-foreground uppercase">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-display text-2xl text-foreground uppercase">Values</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {values.map(([title, desc], i) => (
              <Reveal key={title} delay={i * 30} className="frost-card p-6">
                <h3 className="font-display text-lg text-accent uppercase">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-display text-2xl text-foreground uppercase">FAQ</h2>
          <div className="mt-8 space-y-4">
            {faqs.map(([q, a], i) => (
              <Reveal key={q} delay={i * 20} className="frost-card p-6">
                <h3 className="font-display text-base text-foreground uppercase">{q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Link to="/contact" className="frost-pill-cta inline-flex">
          Start a conversation
        </Link>
      </SiteContainer>
    </>
  );
}