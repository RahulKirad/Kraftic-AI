import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SiteContainer } from "@/components/site/SiteContainer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | KRAFTIC-AI" },
      { name: "description", content: "Start a project with KRAFTIC-AI — AI, software engineering and digital product delivery." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        italic="Start"
        title="Let's Build What's Next."
        text="Share your vision, timeline and constraints. We'll respond with an architecture-first plan."
      />
      <SiteContainer as="section" className="py-16 sm:py-24">
        <Reveal className="frost-card mx-auto max-w-2xl p-10">
          <p className="label-mono text-accent">Project inquiry</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Email us at{" "}
            <a href="mailto:hello@kraftic.ai" className="text-foreground underline-offset-2 hover:underline">
              hello@kraftic.ai
            </a>{" "}
            with a short brief — goals, users, stack preferences and target timeline.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="mailto:hello@kraftic.ai" className="frost-pill-cta inline-flex">
              Email Kraftic AI
            </a>
            <Link to="/services" className="frost-hero__cta-ghost inline-flex items-center rounded-full px-5 py-2.5 text-sm">
              Explore services
            </Link>
          </div>
        </Reveal>
      </SiteContainer>
    </>
  );
}