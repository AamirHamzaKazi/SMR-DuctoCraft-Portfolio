import React from "react";
import Image from "next/image";
import { ArrowRight, PhoneCall } from "lucide-react";
import { COMPANY } from "@/data/company";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-charcoal pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[92svh]"
    >
      {/* Architectural Exposed-Ductwork Backdrop from Catalogue Cover */}
      <Image
        src="/images/hero/hero-ductwork.webp"
        alt="Exposed architectural HVAC ductwork installation"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-35"
      />

      {/* Directional Charcoal Scrim & Subtle Dot Matrix */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-charcoal/65"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/60"
        aria-hidden="true"
      />
      <div className="bg-dot-matrix absolute inset-0 opacity-35" aria-hidden="true" />

      {/* Subtle Diagonal Gold Accent Line echoing Catalogue Cover */}
      <div
        className="pointer-events-none absolute -right-24 bottom-0 hidden h-[1px] w-[55%] -rotate-12 bg-gradient-to-r from-transparent via-gold/60 to-transparent lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex flex-wrap items-center gap-3 border border-gold/35 bg-charcoal/70 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {COMPANY.name} · {COMPANY.tagline}
            </span>
          </div>

          <h1 className="mt-6 font-display text-[2.25rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[4.125rem]">
            Engineering Airflow.{" "}
            <span className="text-gold">Delivering Excellence.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg lg:text-xl">
            With over {COMPANY.experienceYears} years of industry experience, {COMPANY.name}{" "}
            delivers precision-engineered HVAC ducting, fabrication and ventilation solutions for
            demanding commercial and industrial projects.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#capabilities"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm bg-brand-orange px-6 py-3.5 text-sm font-bold tracking-wide text-charcoal transition-colors hover:bg-brand-orange-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-base"
            >
              <span>Explore Our Capabilities</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm border border-gold/45 bg-charcoal/60 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-gold hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-base"
            >
              <PhoneCall className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Contact Us</span>
            </a>
          </div>
        </div>

        {/* Disciplined Bottom Credibility Strip */}
        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-white/15 pt-7 sm:grid-cols-3 sm:gap-8 lg:mt-20">
          <div>
            <p className="font-display text-2xl font-bold text-gold tabular-nums sm:text-3xl">
              {COMPANY.experienceYears} Years
            </p>
            <p className="mt-1 text-sm text-neutral-300">
              Proven HVAC manufacturing &amp; site execution heritage
            </p>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-white sm:text-xl">
              Custom Sheet Metal &amp; Ducting
            </p>
            <p className="mt-1 text-sm text-neutral-300">
              TDC, Round, Capsule, Aluminium, SS &amp; MS/CRCA systems
            </p>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-white sm:text-xl">
              Commercial &amp; Industrial Scale
            </p>
            <p className="mt-1 text-sm text-neutral-300">
              Trusted by leading MEP contractors, hotels &amp; hospitals
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
