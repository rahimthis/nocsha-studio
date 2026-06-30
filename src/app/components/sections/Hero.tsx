"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "../ui/Button";
import LogoMarquee from "../ui/LogoMarquee";


export default function Hero() {
    return (

        <section
            id="home"
            className="relative min-h-screen flex flex-col items-center bg-white overflow-hidden pt-20 pb-10 lg:py-0 lg:justify-center"
        >
            {/* Soft color blobs — exactly like reference */}
            <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[#F5C200] opacity-[0.10] blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[100px] left-[10%] w-[300px] h-[300px] rounded-full bg-[#F5C200] opacity-20 blur-[100px] pointer-events-none" />
            <div className="absolute top-[20%] right-[5%] w-[250px] h-[250px] rounded-full bg-[#131929] opacity-[0.04] blur-[80px] pointer-events-none" />

            {/* ── Main content ── */}
            <div className="relative z-10 flex flex-col items-center text-center max-w-7xl mx-auto px-3 lg:px-4 pt-10 lg:pt-20">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="inline-flex items-center gap-2 bg-[#F5C200]/12 border border-[#F5C200]/30 px-4 py-1.5 rounded-full mb-8"
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F5C200] animate-pulse" />
                    <span className="text-sm font-semibold text-[#131929]">
                        Web Agency for Clinics & Fitness
                    </span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    className="text-[40px] md:text-6xl lg:text-7xl font-bold text-[#131929] leading-[1.08]  mb-6"
                >
                    Websites that {" "}
                    help clinics & fitness businesses {" "} 
                    get more{" "}
                    <span className="relative lg:inline-block inline">
                        <span className="text-[#F5C200]">bookings</span>

                        <svg
                            className="absolute -bottom-1 left-0 w-full"
                            viewBox="0 0 240 6"
                            fill="none"
                        >
                            <path
                                d="M1 4 Q60 1 120 4 Q180 7 239 4"
                                stroke="#F5C200"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                opacity="0.5"
                            />
                        </svg>
                    </span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="text-sm md:text-lg text-[#131929]/50 leading-relaxed mb-10 max-w-3xl"
                >
                    I help clinics and fitness brands get more bookings through modern
                    websites, redesigns, and online booking systems.
                </motion.p>

                {/* CTA Row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="flex flex-col sm:flex-row items-center gap-4 mb-10"
                >
                    <Button href="#contact" label="Get Started" variant="primary" />

                    {/* Secondary CTA */}

                    {/* <Button href="#portfolio" label="View Projects" variant="secondary" /> */}
                    <Button href="#portfolio" label="See Our Work" variant="outline" />


                </motion.div>

                {/* Social proof row */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.45 }}
                    className="flex items-center gap-3"
                >
                    {/* Avatar stack */}
                    <div className="flex -space-x-2.5">
                        {[
                            "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=48&h=48&fit=crop&crop=face",
                            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=48&h=48&fit=crop&crop=face",
                            "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=48&h=48&fit=crop&crop=face",
                            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=48&h=48&fit=crop&crop=face",
                        ].map((src, i) => (
                            <Image
                                key={i}
                                src={src}
                                alt="Client"
                                width={32}
                                height={32}
                                unoptimized
                                className="w-10 h-10 rounded-full border-2 border-white object-cover"
                            />
                        ))}
                    </div>
                    {/* Stars + text */}
                    <div className="flex flex-col items-start">
                        <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} className="w-5 h-5 fill-[#F5C200]" viewBox="0 0 24 24">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                </svg>
                            ))}
                        </div>
                        <span className="text-sm text-[#131929]/45 font-medium">
                            Trusted by 50+ clinics & fitness brands
                        </span>
                    </div>
                </motion.div>
            </div>

            {/* ── Logo strip (like reference) ── */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="relative z-10 w-full max-w-7xl mx-auto mt-6 lg:mt-20 px-4 text-center"
            >
                <p className="text-center text-base sm:text-lg lg:text-xl text-[#131929] font-bold uppercase tracking-wide sm:tracking-widest mb-8 break-words">
                    Loved by clinics & fitness businesses
                </p>
                <LogoMarquee />
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <motion.div
                    animate={{ y: [0, 7, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-5 h-8 border border-[#131929]/15 rounded-full flex items-start justify-center pt-1.5"
                >
                    <div className="w-1 h-2 bg-[#131929]/25 rounded-full" />
                </motion.div>
            </motion.div>
        </section>
    );
}