"use client";

import { useEffect, useRef, useState } from "react";
import { trustLogos } from "./BrandLogs";

// replace with your trustLogos import
// import { trustLogos } from "../ui/BrandLogs";

export default function LogoMarquee() {
    const [offset, setOffset] = useState(0);
    const [transition, setTransition] = useState(true);
    const itemWidth = 200; // px per logo item
    const total = trustLogos.length;
    const speed = 30; // ms per frame tick

    const offsetRef = useRef(0);
    const rafRef = useRef<number | null>(null);

    useEffect(() => {
        const tick = () => {
            offsetRef.current += 0.5; // scroll speed — increase for faster
            if (offsetRef.current >= itemWidth * total) {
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
        <div className="relative overflow-hidden w-full">


            <p className="text-center text-xl text-[#131929] font-medium uppercase tracking-widest mb-10">
                Loved by clinics & fitness businesses
            </p>


            {/* Left fade */}
            <div className="absolute left-0 bottom-0 h-10 w-24 z-10 pointer-events-none"
                style={{ background: "linear-gradient(to right, #FEFAEA 0%, rgba(255,255,255,0) 100%)", }} />

            {/* Right fade */}
            <div className="absolute right-0 bottom-0 h-10 w-24 z-10 pointer-events-none"
                style={{ background: "linear-gradient(to left, #ffffff 0%, rgba(255,255,255,0) 100%)", }} />

            <div
                className="flex items-center"
                style={{
                    transform: `translateX(-${offset}px)`,
                    willChange: "transform",
                }}
            >
                {extended.map((logo, i) => (
                    <div
                        key={i}
                        style={{ minWidth: `${itemWidth}px` }}
                        className="flex items-center gap-3 text-[#131929]/25 hover:text-[#131929]/50 transition-colors cursor-default px-6"
                    >
                        <span className="[&>svg]:h-8 [&>svg]:w-auto">
                            {logo.svg}
                        </span>
                        <span className="text-[20px] font-semibold whitespace-nowrap">{logo.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}