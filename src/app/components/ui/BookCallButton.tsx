// src/app/components/ui/BookCallButton.tsx
"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

type Props = {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "small";
  label?: string;
  className?: string;
};

export default function BookCallButton({
  variant = "primary",
  label = "Book a Free Call",
  className = "",
}: Props) {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "15min" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  const variants = {
    primary:   { wrapper: "bg-[#131929] text-white",                        overlay: "bg-[#F5C200]",      text: "group-hover:text-[#131929]" },
    secondary: { wrapper: "bg-[#ffffff] text-[#131929]",                    overlay: "bg-[#F5C200]",      text: "group-hover:text-[#131929]" },
    outline:   { wrapper: "border border-[#131929]/25 bg-transparent text-[#131929]", overlay: "bg-[#131929]", text: "group-hover:text-white" },
    ghost:     { wrapper: "bg-transparent text-[#131929]/60",               overlay: "bg-[#131929]/10",   text: "group-hover:text-[#131929]" },
    small:     { wrapper: "bg-[#131929] text-white text-[13px]",            overlay: "bg-[#F5C200]",      text: "group-hover:text-[#131929]" },
  };

  const v = variants[variant];

  return (
    <button
      data-cal-namespace="15min"
      data-cal-link="nocshastudio/15min"
      data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
      className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full font-semibold transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] px-7 py-3.5 text-[15px] w-fit cursor-pointer ${v.wrapper} ${className}`}
    >
      {/* Overlay */}
      <span className={`absolute -inset-px ${v.overlay} -translate-x-full rounded-full transition-transform duration-300 ease-out group-hover:translate-x-0`} />

      {/* Label */}
      <span className={`relative z-10 transition-colors duration-300 ${v.text}`}>
        {label}
      </span>

      {/* Arrow */}
      <span className={`relative z-10 h-5 w-5 transition-colors duration-300 ${v.text}`}
        style={{ display: "inline-flex", flexShrink: 0, transform: "rotate(-45deg)", overflow: "hidden", position: "relative" }}
      >
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          className="transition-all duration-300 group-hover:translate-x-4 group-hover:opacity-0"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          className="-translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </span>
    </button>
  );
}