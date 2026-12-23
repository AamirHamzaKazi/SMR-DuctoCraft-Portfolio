import React from "react";
import Image from "next/image";
import { COMPANY } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  return (
    <section id="about" className="bg-alabaster bg-grid-blueprint py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Visual Composition */}
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="relative overflow-hidden rounded-sm border border-gold/40 bg-charcoal shadow-xl">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/about/hvac-workshop.webp"
                    alt="SMR DuctoCraft HVAC duct manufacturing and fabrication facility"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-gold/25 bg-charcoal-elevated px-6 py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="font-display text-3xl font-extrabold text-gold tabular-nums sm:text-4xl">
                        {COMPANY.experienceYears}
                      </p>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-300">
                        Years in HVAC Engineering
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-sm font-bold text-white">Mumbai, India</p>
                      <p className="mt-0.5 text-xs text-neutral-400">
                        Manufacturing &amp; Site Execution
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial Narrative */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <SectionHeading
              eyebrow="About SMR DuctoCraft"
              title="Four Decades of Dependable HVAC Manufacturing & Execution"
              subtitle="Established as a trusted manufacturing and fabrication partner to India's leading HVAC contractors, MEP consultants, and infrastructure developers."
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
              <p>
                With over <strong className="font-semibold text-ink">45 years of industry experience</strong>,{" "}
                {COMPANY.name} specialises in HVAC duct manufacturing, precision sheet metal
                fabrication, custom ductwork, ventilation components, and on-site fabrication and
                installation.
              </p>
              <p>
                From standard rectangular TDC and round duct runs to custom-fabricated transitions,
                fire dampers, louvers, diffusers, and commercial kitchen hoods, our workshop and
                site teams support complex commercial, hospitality, healthcare, and industrial
                projects with consistent workmanship and dependable timelines.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-neutral-300 pt-7 sm:grid-cols-3">
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                  In-House Fabrication
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  Dedicated workshop production across GI, Aluminium, SS &amp; MS/CRCA.
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                  On-Site Execution
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  Coordinated site fabrication and installation for large-scale projects.
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                  Industry Trust
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  Long-standing partnerships with reputed HVAC and enterprise leaders.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
