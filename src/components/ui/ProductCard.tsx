"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ProductItem } from "@/data/products";

interface ProductCardProps {
  product: ProductItem;
  onSelect: (product: ProductItem) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-neutral-200 bg-surface shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-bronze/60 hover:shadow-lg">
      {/* Seamless Dark Studio Viewport matching Catalogue Photography */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal border-b border-gold/25 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
        aria-label={`Inspect ${product.name}`}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-gold/30 bg-charcoal/80 text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>

      {/* Clean Typographic Footer */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-bronze">
            {product.categoryLabel}
          </p>
          <h3 className="mt-1.5 font-display text-lg font-bold text-ink sm:text-xl">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-ink transition-colors hover:text-brand-orange focus:outline-none focus-visible:text-brand-blue"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
