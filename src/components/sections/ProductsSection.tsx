"use client";

import React, { useState } from "react";
import { PRODUCT_CATEGORIES, PRODUCTS, type ProductCategoryId, type ProductItem } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductModal } from "@/components/ui/ProductModal";

interface ProductsSectionProps {
  onSelectRequirement: (productName: string) => void;
}

export function ProductsSection({ onSelectRequirement }: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategoryId>("duct-systems");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const activeCategoryMeta = PRODUCT_CATEGORIES.find((c) => c.id === activeCategory);
  const filteredProducts = PRODUCTS.filter((p) => p.category === activeCategory);

  const selectedIndex = selectedProduct
    ? filteredProducts.findIndex((p) => p.id === selectedProduct.id)
    : -1;

  const handlePrev = () => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + filteredProducts.length) % filteredProducts.length;
    setSelectedProduct(filteredProducts[prevIdx]);
  };

  const handleNext = () => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredProducts.length;
    setSelectedProduct(filteredProducts[nextIdx]);
  };

  const handleEnquire = (productName: string) => {
    setSelectedProduct(null);
    onSelectRequirement(productName);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="products" className="border-y border-neutral-200 bg-surface py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Product Range"
            title="Precision Engineered. Built to Perform."
            subtitle="Explore our complete catalogue of HVAC duct systems, air distribution hardware, and custom-fabricated sheet metal assemblies."
          />

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Product Categories"
            className="flex flex-wrap gap-2 rounded-sm border border-neutral-200 bg-alabaster p-1.5"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-sm px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all sm:text-sm ${
                    isActive
                      ? "bg-charcoal text-gold shadow-sm"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {activeCategoryMeta ? (
          <p className="mt-6 border-l-2 border-brand-orange pl-3.5 text-sm font-medium text-ink-muted">
            {activeCategoryMeta.subtitle}
          </p>
        ) : null}

        {/* Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={setSelectedProduct} />
          ))}
        </div>
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onEnquire={handleEnquire}
        onPrev={handlePrev}
        onNext={handleNext}
        currentIndex={selectedIndex}
        totalCount={filteredProducts.length}
      />
    </section>
  );
}
