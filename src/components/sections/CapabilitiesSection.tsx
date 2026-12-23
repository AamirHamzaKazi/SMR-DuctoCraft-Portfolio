import React from "react";
import { CAPABILITIES } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden bg-charcoal py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="bg-dot-matrix absolute inset-0 opacity-25" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            theme="dark"
            eyebrow="Our Capabilities"
            title="End-to-End Duct Manufacturing & Project Execution"
            subtitle="Equipped to support HVAC contractors, MEP consultants, and infrastructure developers from shop fabrication through on-site installation."
          />
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center rounded-sm border border-gold/45 px-5 py-3 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-charcoal"
          >
            Discuss Project Requirements
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, idx) => (
            <Reveal key={cap.index} delayMs={idx * 60}>
              <div className="group flex h-full flex-col justify-between rounded-sm border border-charcoal-border bg-charcoal-elevated/90 p-7 transition-all duration-300 hover:border-gold/55">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-extrabold text-gold tabular-nums">
                      {cap.index}
                    </span>
                    <span
                      className="h-[1px] w-12 bg-gold/30 transition-all duration-300 group-hover:w-16 group-hover:bg-brand-orange"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{cap.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                    {cap.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
