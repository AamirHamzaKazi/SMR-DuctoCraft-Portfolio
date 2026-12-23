import React from "react";
import { MessageCircle, Phone, FileText } from "lucide-react";
import { COMPANY } from "@/data/company";

export function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp.number}?text=${encodeURIComponent(
    "Hello SMR DuctoCraft, I would like to enquire about HVAC ducting / fabrication."
  )}`;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-gold/30 bg-charcoal/95 backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick Contact Actions"
    >
      <a
        href={`tel:${COMPANY.phones[0].raw}`}
        className="flex h-14 items-center justify-center gap-1.5 border-r border-white/10 text-xs font-semibold text-white active:bg-white/10"
      >
        <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
        <span>Call Now</span>
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 items-center justify-center gap-1.5 border-r border-white/10 text-xs font-semibold text-white active:bg-white/10"
      >
        <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        href="#contact"
        className="flex h-14 items-center justify-center gap-1.5 bg-brand-orange text-xs font-bold text-charcoal active:bg-brand-orange-hover"
      >
        <FileText className="h-4 w-4" aria-hidden="true" />
        <span>Get Quote</span>
      </a>
    </div>
  );
}
