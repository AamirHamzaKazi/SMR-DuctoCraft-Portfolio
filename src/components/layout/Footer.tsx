import React from "react";
import Image from "next/image";
import { COMPANY, NAV_LINKS } from "@/data/company";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/25 bg-[#08090a] text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          <div>
            <div className="relative h-10 w-40">
              <Image
                src="/images/brand/ductocraft-logo.png"
                alt="SMR DuctoCraft"
                fill
                sizes="160px"
                className="object-contain object-left"
              />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-400">
              {COMPANY.name} — {COMPANY.tagline} Over {COMPANY.experienceYears} years of HVAC duct
              manufacturing, sheet metal fabrication, and on-site project execution.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Quick Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-neutral-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Workshop &amp; Office
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">{COMPANY.addressFull}</p>
            <div className="mt-3 flex flex-col gap-1 text-sm tabular-nums">
              <a
                href={`tel:${COMPANY.phones[0].raw}`}
                className="text-neutral-200 transition-colors hover:text-gold"
              >
                {COMPANY.phones[0].display}
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-neutral-200 transition-colors hover:text-gold"
              >
                {COMPANY.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <p>{COMPANY.website}</p>
        </div>
      </div>
    </footer>
  );
}
