import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, SectionHead } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs, services } from "@/lib/content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact KRAFTIC-AI | Start Your Project" },
      { name: "description", content: "Have an idea? Let's engineer it. Tell KRAFTIC-AI about your AI, software or digital product project." },
      { property: "og:title", content: "Contact KRAFTIC-AI | Start Your Project" },
      { property: "og:description", content: "Have an idea? Let's engineer it." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const fields = [
  ["name", "Full name", "text", true],
  ["company", "Business / Company name", "text", false],
  ["email", "Email address", "email", true],
  ["phone", "Contact number", "tel", false],
  ["country", "Country", "text", false],
  ["budget", "Estimated budget", "text", false],
  ["timeline", "Expected timeline", "text", false],
] as const;

function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
    toast.success("Thank you — we'll be in touch soon.");
  };
  return (
    <>
      <PageHero label="Contact Us" italic="Have an Idea?" title="Let's Engineer It." text="Whether you are planning an AI-powered application, a custom software platform or a complete digital transformation, KRAFTIC-AI can help you explore the possibilities." />
      <section className="mx-auto max-w-4xl px-6">
        <Reveal className="panel p-8 md:p-12">
          <p className="label-mono text-accent">Project enquiry</p>
          <form onSubmit={onSubmit} className="mt-8 grid gap-5 md:grid-cols-2">
            {fields.map(([n, l, t, r]) => (
              <label key={n} className="space-y-2 text-sm">
                <span className="text-muted-foreground">{l}{r && " *"}</span>
                <Input name={n} type={t} required={r} maxLength={200} />
              </label>
            ))}
            <label className="space-y-2 text-sm">
              <span className="text-muted-foreground">Service required</span>
              <select name="service" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm">
                {services.map((s) => <option key={s.slug} className="bg-background">{s.title}</option>)}
              </select>
            </label>
            <label className="space-y-2 text-sm md:col-span-2">
              <span className="text-muted-foreground">Project description *</span>
              <Textarea name="description" required rows={5} maxLength={3000} />
            </label>
            <Button type="submit" size="lg" className="label-mono md:col-span-2">Let's Talk About Your Project</Button>
            {sent && <p className="text-sm text-accent md:col-span-2">Message received. We'll review your project and reply soon.</p>}
          </form>
        </Reveal>
      </section>
      <section className="mx-auto mt-28 max-w-4xl px-6">
        <SectionHead label="FAQ" italic="Frequently" title="Asked Questions." />
        <Accordion type="single" collapsible className="mt-10">
          {faqs.map(([q, a]) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger className="text-left text-lg">{q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="font-display mt-20 text-center text-3xl text-muted-foreground">KRAFTIC-AI — <em className="text-glow">Intelligence. Engineering. Innovation.</em></p>
      </section>
    </>
  );
}
