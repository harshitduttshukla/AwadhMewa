import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Royal Awadh / Ayodhya Arch & Saffron Emblem */}
      <span className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#FECC09] via-[#f5bd00] to-[#d99b00] text-[#6E1C1C] shadow-[0_6px_16px_-4px_rgba(0,0,0,0.35)] border border-[#ffe47a]/70 shrink-0">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="w-7 h-7"
        >
          <path
            d="M7 28V16.5C7 11.2 12 7 18 4C24 7 29 11.2 29 16.5V28"
            stroke="#6E1C1C"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M11 28V18C11 14 14.2 11 18 9C21.8 11 25 14 25 18V28"
            stroke="#8D2626"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M18 13C15.8 15.8 15 18.4 15 20.4C15 22.4 16.3 24 18 24C19.7 24 21 22.4 21 20.4C21 18.4 20.2 15.8 18 13Z"
            fill="#8D2626"
          />
          <path
            d="M5 28.5H31"
            stroke="#6E1C1C"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none text-left">
        <span className="flex items-baseline gap-0.5 text-[19px] sm:text-[22px] font-extrabold tracking-tight text-white">
          <span>Awadh</span>
          <span className="text-[#FECC09]">Mewa</span>
        </span>
        {!compact && (
          <span className="text-[9px] sm:text-[9.5px] font-semibold tracking-[0.18em] uppercase text-white/85 mt-1">
            Ayodhya • Shuddh Dry Fruits
          </span>
        )}
      </span>
    </span>
  );
}
