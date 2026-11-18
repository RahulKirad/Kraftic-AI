import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, SectionHead } from "@/components/site/Reveal";
import { values } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About KRAFTIC-AI | Who We Are" },
      { name: "description", content: "KRAFTIC-AI is a technology and digital innovation company building intelligent, scalable and meaningful digital solutions." },
      { property: "og:title", content: "About KRAFTIC-AI | Who We Are" },
      { property: "og:description", content: "KRAFTIC-AI is a technology and digital innovation company building intelligent, scalable and meaningful digital solutions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero label="Who We Are" italic="Engineering Ideas." title="Creating Intelligence. Building the Future." text="KRAFTIC-AI is a technology and digital innovation company focused on building intelligent, scalable and meaningful digital solutions." />
      <section className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>We bring together artificial intelligence, software engineering, modern web technologies and creative product design to help businesses navigate an increasingly digital world.</p>
          <p>Our approach goes beyond writing code. We understand business requirements, identify technical opportunities, design effective user experiences and engineer solutions that can evolve with changing business needs.</p>
        </Reveal>
        <Reveal delay={120} className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>Whether it is an AI-powered application, a custom business platform, an e-commerce ecosystem or an enterprise software solution, our objective remains the same:</p>
          <p className="font-display text-4xl leading-tight text-foreground"><em className="text-glow">build technology</em> that makes a difference.</p>
        </Reveal>
      </section>
      <section className="mx-auto mt-28 grid max-w-6xl gap-4 px-6 md:grid-cols-2">
        <Reveal className="panel p-10"><p className="label-mono text-accent">Our Mission</p><p className="font-display mt-6 text-3xl leading-snug">To empower businesses through intelligent technology, innovative software engineering and digital solutions that transform ideas into practical, scalable products.</p></Reveal>
        <Reveal delay={120} className="panel p-10"><p className="label-mono text-accent">Our Vision</p><p className="font-display mt-6 text-3xl leading-snug">To become a globally recognised AI and digital engineering company, creating intelligent products and technology ecosystems that shape the future of businesses.</p></Reveal>
      </section>
      <section className="mx-auto mt-28 max-w-4xl px-6 text-center">
        <SectionHead center label="Our Philosophy" italic="Technology" title="should create possibilities, not limitations." text="Powerful technology begins with understanding people and business challenges. Artificial intelligence gives us new capabilities, engineering gives those capabilities structure, and creativity turns them into meaningful experiences." />
      </section>
      <section className="mx-auto mt-28 max-w-6xl px-6">
        <SectionHead label="Core Values" italic="What" title="we stand for." />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {values.map(([t, d], i) => (
            <Reveal key={t} delay={i * 70} className="panel p-7">
              <p className="label-mono text-muted-foreground">0{i + 1}</p>
              <h3 className="font-display mt-6 text-2xl">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
