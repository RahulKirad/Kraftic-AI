import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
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
      <SiteContainer as="section" className="py-12 sm:py-16 lg:py-24">
        <Reveal className="frost-card mx-auto max-w-2xl p-6 sm:p-10">
          <p className="label-mono text-accent">Project inquiry</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Reach out with a short brief — goals, users, stack preferences and target timeline.
          </p>

          <ul className="mt-6 space-y-3 border-y border-border/60 py-6 text-sm">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                <Mail className="h-4 w-4" />
              </span>
              <div>
                <p className="label-mono text-[0.62rem] text-muted-foreground">Email</p>
                <a
                  href="mailto:rahulkirad2@gmail.com"
                  className="text-foreground underline-offset-2 transition-colors hover:text-accent hover:underline"
                >
                  rahulkirad2@gmail.com
                </a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="label-mono text-[0.62rem] text-muted-foreground">Phone</p>
                <a
                  href="tel:+919028560335"
                  className="text-foreground underline-offset-2 transition-colors hover:text-accent hover:underline"
                >
                  9028560335
                </a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="label-mono text-[0.62rem] text-muted-foreground">Address</p>
                <p className="leading-relaxed text-foreground">
                  Ganga Millennia, near The Bishop&apos;s School, Kad Nagar, Undri, Pune, Maharashtra 411060, India
                </p>
              </div>
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="mailto:rahulkirad2@gmail.com" className="frost-pill-cta inline-flex">
              Email Kraftic AI
            </a>
            <a
              href="tel:+919028560335"
              className="frost-hero__cta-ghost inline-flex items-center rounded-full px-5 py-2.5 text-sm"
            >
              Call 9028560335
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
