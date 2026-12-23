import React from "react";
import type { ClientBrand } from "@/data/company";

export function ClientLogo({ id, name }: { id: ClientBrand["id"]; name: string }) {
  switch (id) {
    case "voltas":
      return (
        <div className="flex items-center gap-2.5" aria-label={name}>
          <svg
            viewBox="0 0 36 36"
            className="h-8 w-8 shrink-0 text-[#005596] transition-transform duration-300 group-hover:scale-105"
            fill="none"
            aria-hidden="true"
          >
            <rect width="36" height="36" rx="4" fill="currentColor" fillOpacity="0.1" />
            <path
              d="M9 10L18 26L27 10H22.2L18 18.2L13.8 10H9Z"
              fill="currentColor"
            />
          </svg>
          <span className="font-display text-lg font-extrabold tracking-[0.08em] text-[#005596] uppercase">
            VOLTAS
          </span>
        </div>
      );

    case "reliance":
      return (
        <div className="flex items-center gap-2.5" aria-label={name}>
          <svg
            viewBox="0 0 36 36"
            className="h-8 w-8 shrink-0 text-[#0C4DA2] transition-transform duration-300 group-hover:scale-105"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="18" cy="18" r="16" stroke="#C59F5D" strokeWidth="2.2" />
            <path
              d="M12 24V12H19.5C22.2 12 23.8 13.4 23.8 15.8C23.8 17.7 22.6 19 20.6 19.4L24.2 24H20.4L17.2 19.7H15.2V24H12ZM15.2 17.1H19C20.2 17.1 20.8 16.6 20.8 15.7C20.8 14.9 20.2 14.4 19 14.4H15.2V17.1Z"
              fill="currentColor"
            />
          </svg>
          <span className="font-display text-lg font-extrabold tracking-wide text-[#0C4DA2]">
            Reliance
          </span>
        </div>
      );

    case "mitsubishi":
      return (
        <div className="flex items-center gap-2.5" aria-label={name}>
          <svg
            viewBox="0 0 36 36"
            className="h-8 w-8 shrink-0 text-[#E60012] transition-transform duration-300 group-hover:scale-105"
            fill="currentColor"
            aria-hidden="true"
          >
            <polygon points="18,4 22.5,12.5 18,21 13.5,12.5" />
            <polygon points="18,21 27,21 31.5,29 22.5,29" />
            <polygon points="18,21 13.5,29 4.5,29 9,21" />
          </svg>
          <span className="font-display text-base font-extrabold tracking-[0.06em] text-ink uppercase sm:text-lg">
            MITSUBISHI
          </span>
        </div>
      );

    case "godrej":
      return (
        <div className="flex items-center gap-2.5" aria-label={name}>
          <svg
            viewBox="0 0 36 36"
            className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105"
            fill="none"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="32" height="32" rx="6" fill="#0066B3" fillOpacity="0.1" />
            <path
              d="M24.5 14.5C23.4 12.6 21.1 11.4 18.4 11.4C14.1 11.4 11 14.3 11 18.2C11 22.2 14.1 25 18.3 25C22.1 25 24.8 22.7 25 19.2H18.4V16.6H27.8V18.4C27.8 24.1 23.8 28 18.2 28C12.3 28 8 23.9 8 18.2C8 12.5 12.4 8.5 18.4 8.5C22.4 8.5 25.7 10.3 27.3 13.3L24.5 14.5Z"
              fill="#E31E24"
            />
          </svg>
          <span className="font-display text-xl font-bold tracking-tight text-ink italic">
            Godrej
          </span>
        </div>
      );
  }
}
