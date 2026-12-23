import React from "react";
import { ArrowRight } from "lucide-react";
import { COMPANY, WHY_CHOOSE_US } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="bg-alabaster py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Why Choose SMR DuctoCraft"
                title="Built on Craftsmanship, Proven on Site"
                subtitle="When project timelines and airflow performance matter, contractors and developers rely on an experienced fabrication partner."
              />

              <div className="mt-8 rounded-sm border-l-4 border-brand-orange bg-surface p-6 shadow-xs">
                <p className="font-display text-lg font-bold text-ink">
                  &ldquo;{COMPANY.tagline}&rdquo;
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Over {COMPANY.experienceYears} years of hands-on HVAC ducting and sheet metal
                  fabrication experience across commercial, hospitality, healthcare, and industrial
                  developments.
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-orange-hover hover:underline"
                >
                  <span>Request a Project Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Structured Editorial Index (No Generic Icon Boxes) */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-neutral-300 border-y border-neutral-300">
              {WHY_CHOOSE_US.map((item, idx) => (
                <Reveal key={item.index} delayMs={idx * 50}>
                  <div className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <div className="sm:col-span-2">
                      <span className="font-display text-xl font-extrabold text-bronze tabular-nums">
                        {item.index}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
