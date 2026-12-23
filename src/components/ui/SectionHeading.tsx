import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  theme = "light",
  align = "left",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] ${
          isDark ? "text-gold" : "text-bronze"
        } ${align === "center" ? "justify-center" : ""}`}
      >
        <span className="h-[1px] w-6 bg-current" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.625rem] lg:leading-[1.15] ${
          isDark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-neutral-300" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
