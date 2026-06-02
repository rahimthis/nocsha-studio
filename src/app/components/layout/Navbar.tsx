"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#portfolio" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    return (
        <>
            <motion.header
                initial={false}
                animate={{
                    backgroundColor: scrolled
                        ? "#10172A"
                        : "rgba(16,23,42,0)",
                    marginTop: scrolled ? "10px" : "0px",
                    
                }}
                transition={{
                    duration: 0.3,
                    ease: "easeInOut",
                }}
                style={{
                    backgroundColor: scrolled
                        ? "#10172A"
                        : "transparent",
                }}
                className="fixed top-4 left-0 right-0 z-50 w-full backdrop-blur-md max-w-7xl mx-auto rounded-xl"
            >


                
                 {/* bluer effect on scroll */}

                 {/* <motion.header
                initial={false}
                animate={{
                    marginTop: scrolled ? "10px" : "0px",
                }}
                transition={{
                    duration: 0.3,
                    ease: "easeInOut",
                }}
                style={{
                    backgroundColor: scrolled
                    ? "rgba(16, 23, 42, 0.75)"
                    : "rgba(16, 23, 42, 0)",

                    backdropFilter: scrolled ? "blur(16px)" : "blur(0px)",
                    WebkitBackdropFilter: scrolled ? "blur(16px)" : "blur(0px)",
                }}
                className="fixed top-0 left-0 right-0 z-50 w-full max-w-7xl mx-auto rounded-xl"
                > */}
               


                <div className=" px-5 lg:px-10">
                    <div className="flex items-center justify-between h-18">

                        {/* Logo — crossfade on scroll */}
                        <Link href="/" className="shrink-0 relative">
                            {/* Default logo — visible at top */}
                            <Image
                                src="/images/logo.png"
                                alt="Nocsha Studio"
                                width={180}
                                height={44}
                                priority
                                className={`h-auto max-h-[38px] w-auto object-contain transition-opacity duration-300
                                ${scrolled ? "opacity-0" : "opacity-100"}`}
                            />
                            {/* White logo — visible on scroll */}
                            <Image
                                src="/images/whitelogo.png"
                                alt="Nocsha Studio"
                                width={180}
                                height={44}
                                className={`absolute inset-0 h-auto max-h-[38px] w-auto object-contain transition-opacity duration-300
                                 ${scrolled ? "opacity-100" : "opacity-0"}`}
                            />
                        </Link>
                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center gap-1">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, y: -6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.05 * i + 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        className={`
                      relative px-4 py-2 text-[15px] font-medium
                      transition-colors duration-200
                      group hover:text-[#F5C200]
                      ${scrolled
                                                ? "text-white"
                                                : "text-[#131929]"
                                            }
                    `}
                                    >
                                        {link.label}

                                        <span className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-[#F5C200] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>

                        {/* Desktop CTA */}
                        <motion.div
                            className="hidden md:flex items-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            <Link
                                href="#contact"
                                className={`
                                    relative inline-flex items-center gap-2
                                    px-5 py-2.5 rounded-full
                                    text-[14px] font-semibold overflow-hidden
                                    group transition-transform duration-200
                                    hover:scale-[1.03] active:scale-[0.97]
                                    ${scrolled
                                        ? "bg-white text-[#131929]"
                                        : "bg-[#131929] text-white"
                                    }
                                `}
                            >
                                <span className="absolute inset-0 bg-[#F5C200] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />

                                <span className="relative z-10 transition-colors duration-300 group-hover:text-[#131929]">
                                    Get Free Audit
                                </span>

                                <svg
                                    className="relative z-10 w-4 h-4 transition-colors duration-300 group-hover:text-[#131929]"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2.2}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                                    />
                                </svg>
                            </Link>
                        </motion.div>

                        {/* Mobile Hamburger */}
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle menu"
                            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.25 rounded-lg hover:bg-[#F5C200]/10 transition-colors"
                        >
                            <motion.span
                                animate={
                                    menuOpen
                                        ? { rotate: 45, y: 7 }
                                        : { rotate: 0, y: 0 }
                                }
                                transition={{ duration: 0.25 }}
                                className={`
                  block w-5.5 h-0.5 rounded-full origin-center
                  ${scrolled
                                        ? "bg-white"
                                        : "bg-[#131929]"
                                    }
                `}
                            />

                            <motion.span
                                animate={
                                    menuOpen
                                        ? { opacity: 0, scaleX: 0 }
                                        : { opacity: 1, scaleX: 1 }
                                }
                                transition={{ duration: 0.2 }}
                                className={`
                  block w-5.5 h-0.5 rounded-full
                  ${scrolled
                                        ? "bg-white"
                                        : "bg-[#131929]"
                                    }
                `}
                            />

                            <motion.span
                                animate={
                                    menuOpen
                                        ? { rotate: -45, y: -7 }
                                        : { rotate: 0, y: 0 }
                                }
                                transition={{ duration: 0.25 }}
                                className={`
                  block w-5.5 h-0.5 rounded-full origin-center
                  ${scrolled
                                        ? "bg-white"
                                        : "bg-[#131929]"
                                    }
                `}
                            />
                        </button>

                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <>
                        <motion.div
                            key="backdrop"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 z-40 bg-black/25 backdrop-blur-sm md:hidden"
                            onClick={() => setMenuOpen(false)}
                        />

                        <motion.div
                            key="mobile-menu"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{
                                type: "spring",
                                stiffness: 340,
                                damping: 32,
                            }}
                            className="fixed top-0 right-0 bottom-0 z-50 w-70 bg-white shadow-2xl md:hidden flex flex-col"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between px-6 h-18 border-b border-gray-100">
                                <Image
                                    src="/images/whitelogo.png"
                                    alt="Nocsha Studio"
                                    width={130}
                                    height={32}
                                    className="h-auto max-h-7 w-auto object-contain"
                                />

                                <button
                                    onClick={() => setMenuOpen(false)}
                                    aria-label="Close menu"
                                    className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#F5C200]/15 transition-colors"
                                >
                                    <svg
                                        className="w-5 h-5 text-[#131929]"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>

                            {/* Links */}
                            <nav className="flex flex-col px-4 pt-6 gap-1 flex-1">
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.href}
                                        initial={{ opacity: 0, x: 24 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.05 * i + 0.1 }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setMenuOpen(false)}
                                            className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-[15px] font-medium text-[#131929] hover:bg-[#F5C200]/12 transition-all duration-200 group"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#F5C200] scale-0 group-hover:scale-100 transition-transform duration-200" />

                                            {link.label}
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>

                            {/* CTA */}
                            <div className="px-6 pb-8 pt-4 border-t border-gray-100">
                                <Link
                                    href="#contact"
                                    onClick={() => setMenuOpen(false)}
                                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#131929] text-white text-[15px] font-semibold hover:bg-[#F5C200] hover:text-[#131929] transition-all duration-200 active:scale-[0.98]"
                                >
                                    Get Free Audit

                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2.2}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                                        />
                                    </svg>
                                </Link>

                                <p className="text-center text-[12px] text-[#131929]/40 mt-3">
                                    Free — no commitment
                                </p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}