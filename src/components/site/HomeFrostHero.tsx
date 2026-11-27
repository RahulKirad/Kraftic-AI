import { Link } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";
import frostHero from "@/assets/frost-hero.jpg";

export function HomeFrostHero() {
  return (
    <section className="frost-hero">
      <img
        src={frostHero}
        alt=""
        width={1672}
        height={941}
        decoding="async"
        fetchPriority="high"
        className="frost-hero__art hero-zoom"
      />
      <div className="frost-hero__veil" aria-hidden="true" />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-[82rem] flex-1 flex-col justify-center px-6 pt-28 pb-24 sm:px-10 lg:px-14">
        <div className="max-w-2xl">
          <h1 className="frost-hero__title rise text-5xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.6rem]">
            <span className="inline-flex items-baseline gap-3 sm:gap-4">
              <span>KRAFTIC</span>
              <span className="text-3xl font-extrabold tracking-normal text-accent sm:text-5xl lg:text-[3.1rem]">
                AI
              </span>
            </span>
            <span className="block">SYSTEMS</span>
          </h1>

          <p
            className="rise mt-6 max-w-lg text-sm leading-relaxed text-foreground/82 sm:text-base sm:leading-relaxed"
            style={{ animationDelay: "120ms" }}
          >
            KRAFTIC-AI engineers intelligent software, generative AI platforms, and scalable digital
            products with clarity and precision. From custom models to production cloud deployment,
            we turn ambitious ideas into enduring technology.
          </p>

          <div className="rise mt-8 flex flex-wrap items-center gap-4" style={{ animationDelay: "220ms" }}>
            <Link to="/contact" className="frost-pill-cta px-8 py-3 text-sm">
              Start a Project
            </Link>
          </div>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="frost-hero__watermark absolute right-8 bottom-10 hidden text-6xl sm:block lg:right-14 lg:text-8xl"
      >
        KRAFTIC
      </p>

      <a
        href="#capabilities"
        aria-label="Scroll to capabilities"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 p-2 text-foreground/75 transition-all duration-300 hover:translate-y-1 hover:text-accent"
      >
        <ArrowDown className="h-6 w-6" strokeWidth={1.35} />
      </a>
    </section>
  );
}