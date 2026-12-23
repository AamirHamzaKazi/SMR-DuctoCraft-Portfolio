"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Building2, MapPin } from "lucide-react";
import { LANDMARK_PROJECTS, MAJOR_CLIENTS } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ClientLogo } from "@/components/ui/ClientLogo";

export function ClientsProjectsSection() {
  const [activeProjectId, setActiveProjectId] = useState<string>(LANDMARK_PROJECTS[0].id);

  return (
    <section
      id="clients-projects"
      className="border-b border-neutral-200 bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Clients & Project Experience"
          title="Trusted Across Landmark Indian Developments"
          subtitle="Decades of dependable fabrication and execution have earned long-standing relationships with leading engineering organisations and prestigious project developments."
        />

        {/* Major Clients — Logo & Interactive Tap/Hover Showcase */}
        <Reveal className="mt-12">
          <div className="rounded-sm border border-neutral-200 bg-alabaster p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-bronze">
                Reputed Organisations We Have Worked With
              </h3>
              <p className="text-xs font-medium text-ink-muted">
                And leading HVAC contractors &amp; MEP consultants
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
              {MAJOR_CLIENTS.map((client) => (
                <div
                  key={client.id}
                  className="group flex flex-col items-center justify-center rounded-sm border border-neutral-200 bg-surface px-5 py-6 text-center shadow-2xs transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-md"
                >
                  <ClientLogo id={client.id} name={client.name} />
                  <span className="mt-2.5 text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                    {client.sector}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Landmark Projects — Interactive Mobile-Friendly Snap Carousel & Desktop Grid */}
        <Reveal delayMs={100} className="mt-14">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-bronze">
                Selected Landmark Projects
              </h3>
              <p className="mt-1 text-sm text-ink-muted sm:hidden">
                Swipe horizontally or tap a project card to highlight.
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-1.5">
              {LANDMARK_PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveProjectId(project.id)}
                  className={`rounded-sm px-2.5 py-1 text-xs font-semibold transition-colors ${
                    activeProjectId === project.id
                      ? "bg-charcoal text-gold"
                      : "bg-alabaster text-ink-muted hover:text-ink"
                  }`}
                >
                  {project.name}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile: Smooth horizontal snap-scroll cards | Desktop: Responsive Architectural Grid */}
          <div className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
            {LANDMARK_PROJECTS.map((project) => {
              const isSelected = activeProjectId === project.id;
              return (
                <article
                  key={project.id}
                  onClick={() => setActiveProjectId(project.id)}
                  className={`group relative w-[78vw] max-w-[300px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-sm border bg-charcoal transition-all duration-300 active:scale-[0.98] sm:w-auto sm:max-w-none ${
                    isSelected
                      ? "border-gold ring-2 ring-gold/30 shadow-xl"
                      : "border-neutral-200 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        sizes="(max-width: 640px) 78vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="bg-dot-matrix flex h-full w-full items-center justify-center bg-gradient-to-br from-charcoal-elevated via-charcoal to-[#14171c]">
                        <div className="flex h-14 w-14 items-center justify-center rounded-sm border border-gold/35 bg-charcoal/80 text-gold transition-transform duration-300 group-hover:scale-110">
                          <Building2 className="h-6 w-6" aria-hidden="true" />
                        </div>
                      </div>
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="relative bg-charcoal px-5 py-4 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                        {project.sector}
                      </span>
                    </div>
                    <h4 className="mt-1 font-display text-lg font-bold text-white transition-colors group-hover:text-gold">
                      {project.name}
                    </h4>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-neutral-400">
                      <MapPin className="h-3 w-3 text-brand-orange" aria-hidden="true" />
                      <span>{project.location}</span>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
