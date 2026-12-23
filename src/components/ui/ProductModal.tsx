"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Check, ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
import type { ProductItem } from "@/data/products";
import { COMPANY } from "@/data/company";

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onEnquire: (productName: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
  currentIndex?: number;
  totalCount?: number;
}

export function ProductModal({
  product,
  onClose,
  onEnquire,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: ProductModalProps) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [product, onClose, onPrev, onNext]);

  if (!product) return null;

  const whatsappUrl = `https://wa.me/${COMPANY.formWhatsapp.number}?text=${encodeURIComponent(
    `Hello SMR DuctoCraft, I would like to enquire about ${product.name} (${product.categoryLabel}).`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-lg border border-gold/40 bg-surface shadow-2xl sm:rounded-sm"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Utility Bar */}
        <div className="flex items-center justify-between border-b border-neutral-200 bg-alabaster px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-brand-orange" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-bronze">
              {product.categoryLabel}
            </p>
            {typeof currentIndex === "number" && typeof totalCount === "number" ? (
              <span className="text-xs font-medium text-ink-muted tabular-nums">
                ({currentIndex + 1} / {totalCount})
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            {onPrev && onNext ? (
              <div className="mr-2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-300 bg-surface text-ink transition-colors hover:border-ink"
                  aria-label="Previous product"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-300 bg-surface text-ink transition-colors hover:border-ink"
                  aria-label="Next product"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-neutral-300 bg-surface text-ink transition-colors hover:bg-charcoal hover:text-white"
              aria-label="Close product details"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="grid overflow-y-auto md:grid-cols-12">
          {/* Dark Studio Image Stage */}
          <div className="relative flex items-center justify-center bg-charcoal p-6 md:col-span-6 md:p-8">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-gold/25 bg-[#0a0a0a]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-contain p-2"
              />
            </div>
          </div>

          {/* Specification & Enquiry Panel */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <h3
                id="product-modal-title"
                className="font-display text-2xl font-bold text-ink sm:text-[1.75rem]"
              >
                {product.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                {product.overview}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 rounded-sm border border-neutral-200 bg-alabaster p-3.5 text-xs">
                <div>
                  <span className="block font-semibold uppercase tracking-wider text-bronze">
                    Fabrication
                  </span>
                  <span className="mt-0.5 block font-semibold text-ink">
                    Custom &amp; Standard Sizes
                  </span>
                </div>
                <div>
                  <span className="block font-semibold uppercase tracking-wider text-bronze">
                    Supply Scope
                  </span>
                  <span className="mt-0.5 block font-semibold text-ink">
                    Workshop &amp; Site Execution
                  </span>
                </div>
              </div>

              <div className="mt-5 border-t border-neutral-200 pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink">
                  Typical Applications
                </p>
                <ul className="mt-3 space-y-2">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2 text-sm text-ink-muted">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange"
                        aria-hidden="true"
                      />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-2.5 border-t border-neutral-200 pt-5 sm:flex-row">
              <button
                type="button"
                onClick={() => onEnquire(product.name)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-brand-orange px-5 py-3 text-sm font-bold text-charcoal transition-colors hover:bg-brand-orange-hover"
              >
                <span>Request Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-emerald-600/40 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
