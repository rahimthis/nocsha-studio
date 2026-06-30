"use client";

import { useEffect, useRef, useState } from "react";
import { trustLogos } from "./BrandLogs";

export default function LogoMarquee() {
    const [offset, setOffset] = useState(0);
    const total = trustLogos.length;

    const offsetRef = useRef(0);
    const rafRef = useRef<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const trackWidthRef = useRef(0);

    useEffect(() => {
        // measure actual rendered width of ONE set of logos (not hardcoded px)
        if (containerRef.current) {
            trackWidthRef.current = containerRef.current.scrollWidth / 3; // we render 3 copies
        }

        const tick = () => {
            offsetRef.current += 0.5;
            if (offsetRef.current >= trackWidthRef.current) {
                offsetRef.current = 0;
            }
            setOffset(offsetRef.current);
            rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
        return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
    }, [total]);

    const extended = [...trustLogos, ...trustLogos, ...trustLogos];

    return (
        <div className="relative overflow-hidden w-full max-w-full mx-auto">
            {/* Left fade */}
            <div
                className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 z-10 pointer-events-none"
                style={{ background: "linear-gradient(to right, #FEFAEA 0%, rgba(255,255,255,0) 100%)" }}
            />
            {/* Right fade */}
            <div
                className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 z-10 pointer-events-none"
                style={{ background: "linear-gradient(to left, #ffffff 0%, rgba(255,255,255,0) 100%)" }}
            />

            <div
                ref={containerRef}
                className="flex items-center w-max"
                style={{
                    transform: `translateX(-${offset}px)`,
                    willChange: "transform",
                }}
            >
                {extended.map((logo, i) => (
                    <div
                        key={i}
                        className="flex items-center gap-2 sm:gap-3 text-[#131929]/25 hover:text-[#131929]/50 transition-colors cursor-default px-4 sm:px-6 shrink-0"
                    >
                        <span className="[&>svg]:h-6 sm:[&>svg]:h-8 [&>svg]:w-auto">
                            {logo.svg}
                        </span>
                        <span className="text-base sm:text-[20px] font-semibold whitespace-nowrap">
                            {logo.name}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}