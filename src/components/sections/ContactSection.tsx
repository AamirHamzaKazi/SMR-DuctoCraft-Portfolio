import React from "react";
import { ExternalLink, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/ui/EnquiryForm";

interface ContactSectionProps {
  selectedRequirement?: string;
}

export function ContactSection({ selectedRequirement }: ContactSectionProps) {
  const whatsappDirectUrl = `https://wa.me/${COMPANY.whatsapp.number}?text=${encodeURIComponent(
    "Hello SMR DuctoCraft, I would like to discuss an HVAC ducting / fabrication requirement."
  )}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-charcoal py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="bg-dot-matrix absolute inset-0 opacity-25" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          theme="dark"
          eyebrow="Contact Us"
          title="Connect With SMR DuctoCraft"
          subtitle="Reach out directly for HVAC duct manufacturing, custom sheet metal fabrication, or project quotation enquiries."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Details & Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-gold/25 bg-charcoal-elevated p-6 sm:p-7">
              <div className="space-y-5 divide-y divide-white/10">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                      Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-200">
                      {COMPANY.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                    <a
                      href={COMPANY.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                      Phone
                    </p>
                    <div className="mt-1.5 flex flex-col gap-1.5 tabular-nums">
                      {COMPANY.phones.map((phone) => (
                        <a
                          key={phone.raw}
                          href={`tel:${phone.raw}`}
                          className="text-sm font-semibold text-white transition-colors hover:text-gold"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5">
                  <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                      WhatsApp
                    </p>
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 tabular-nums transition-colors hover:text-emerald-200"
                    >
                      <span>{COMPANY.whatsapp.display}</span>
                      <span className="rounded-sm border border-emerald-500/40 px-2 py-0.5 text-[11px]">
                        Chat Now
                      </span>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                      Email
                    </p>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="mt-1 block text-sm font-semibold text-white transition-colors hover:text-gold"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5">
                  <Globe className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                      Website
                    </p>
                    <a
                      href={COMPANY.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm font-semibold text-white transition-colors hover:text-gold"
                    >
                      {COMPANY.website}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-sm border border-gold/25 bg-charcoal-elevated">
              <iframe
                title="SMR DuctoCraft Govandi Mumbai Location"
                src={`https://maps.google.com/maps?q=${COMPANY.mapsEmbedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full border-0 grayscale contrast-110 invert-[0.9] hue-rotate-180"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm selectedRequirement={selectedRequirement} />
          </div>
        </div>
      </div>
    </section>
  );
}
