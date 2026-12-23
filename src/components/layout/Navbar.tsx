"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/data/company";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md border-b border-gold/25 shadow-lg shadow-black/20"
          : "bg-gradient-to-b from-charcoal/90 via-charcoal/60 to-transparent border-b border-white/10"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Mark */}
        <a
          href="#hero"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-sm"
          aria-label="SMR DuctoCraft Home"
        >
          <div className="relative h-9 w-32 sm:h-10 sm:w-36">
            <Image
              src="/images/brand/ductocraft-logo.png"
              alt="SMR DuctoCraft — Trust the Experts"
              fill
              priority
              sizes="(max-width: 640px) 128px, 144px"
              className="object-contain object-left"
            />
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-200 transition-colors hover:text-gold focus:outline-none focus-visible:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${COMPANY.phones[0].raw}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-200 tabular-nums transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>{COMPANY.phones[0].display}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-sm bg-brand-orange px-4 py-2.5 text-sm font-bold text-charcoal transition-colors hover:bg-brand-orange-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Request Quote
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Full-Width Drawer */}
      {menuOpen ? (
        <div className="lg:hidden border-t border-gold/20 bg-charcoal/98 backdrop-blur-lg">
          <nav className="flex flex-col px-4 py-5 space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-sm px-3 py-3.5 text-base font-medium text-neutral-100 transition-colors hover:bg-white/5 hover:text-gold"
              >
                <span>{link.label}</span>
                <span className="text-xs text-gold/70">→</span>
              </a>
            ))}
            <div className="pt-4 mt-3 border-t border-white/10 flex flex-col gap-3">
              <a
                href={`tel:${COMPANY.phones[0].raw}`}
                className="flex items-center justify-center gap-2 rounded-sm border border-gold/40 px-4 py-3 text-sm font-semibold text-gold tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {COMPANY.phones[0].display}</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center rounded-sm bg-brand-orange px-4 py-3 text-sm font-bold text-charcoal"
              >
                Request a Quotation
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
