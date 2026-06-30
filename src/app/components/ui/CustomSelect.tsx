"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

// ── Reusable custom select ───────────────────────────────────────────────── 
export function CustomSelect({
  name,
  value,
  onChange,
  placeholder,
  options,
}: {
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  placeholder: string;
  options: string[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Click outside → close
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* Trigger — identical styling to original select */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`w-full px-4 py-3 border-b-2 text-[14px] text-left flex items-center justify-between transition-all duration-200 cursor-pointer focus:outline-none ${
          open
            ? "border-[#F5C200]"
            : "border-[#131929]/12 hover:border-[#131929]/25"
        } ${value ? "text-[#131929]" : "text-[#131929]/40"}`}
      >
        <span>{value || placeholder}</span>
        <ChevronDown
          size={15}
          className={`flex-shrink-0 text-[#131929]/40 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown panel */}
      {open && (
        <ul className="absolute left-0 right-0 top-full z-50 mt-1 rounded-xl border border-[#131929]/10 bg-white shadow-[0_8px_32px_-8px_rgba(19,25,41,0.14)] overflow-hidden">
          {options.map((opt) => (
            <li key={opt}>
              <button
                type="button"
                onClick={() => {
                  onChange(name, opt);
                  setOpen(false);
                }}
                className={`w-full px-4 py-2.5 text-left text-[14px] transition-colors duration-150 ${
                  value === opt
                    ? "bg-[#F5C200]/10 text-[#131929] font-semibold"
                    : "text-[#131929]/70 hover:bg-[#131929]/[0.04] hover:text-[#131929]"
                }`}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

