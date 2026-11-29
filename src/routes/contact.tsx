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
      <SiteContainer as="section" className="py-10 sm:py-14 lg:py-20">
        <Reveal className="frost-card grid w-full grid-cols-1 overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          {/* Left visual panel */}
          <div className="relative flex min-h-[240px] flex-col justify-between overflow-hidden border-b border-border/60 bg-[#060d15] p-6 sm:min-h-[300px] sm:p-8 lg:min-h-[460px] lg:border-r lg:border-b-0 lg:p-10">
            <img
              src="/page-hero-neon-city.png"
              alt="KRAFTIC-AI futuristic digital interface"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050c14]/92 via-[#050c14]/45 to-[#050c14]/25"
            />

            <div className="relative z-10">
              <span className="label-mono inline-block rounded-full border border-accent/45 bg-[#060d15]/75 px-3 py-1 text-[0.62rem] text-accent backdrop-blur-md">
                Pune, India · Remote Worldwide
              </span>
            </div>

            <div className="relative z-10 mt-auto">
              <p className="font-display text-lg leading-tight text-white uppercase sm:text-2xl lg:text-3xl">
                Turn Ideas Into <span className="text-accent">Production AI</span>.
              </p>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
                From AI assistants and SaaS platforms to full-stack engineering — we partner closely from discovery to deployment.
              </p>
            </div>
          </div>

          {/* Right contact details panel */}
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-12">
            <p className="label-mono text-accent">Project inquiry</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Reach out with a short brief — goals, users, stack preferences and target timeline.
            </p>

            <ul className="mt-6 space-y-4 border-y border-border/60 py-6 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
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
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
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
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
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

            <div className="mt-7 flex flex-wrap gap-3">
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
          </div>
        </Reveal>
      </SiteContainer>
    </>
  );
}
