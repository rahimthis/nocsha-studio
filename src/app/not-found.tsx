"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

// ─── Floating particle ────────────────────────────────────────────────────

function Particle({ x, y, size, delay, duration }: {
  x: number; y: number; size: number; delay: number; duration: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full bg-zinc-200"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
      animate={{
        y: [0, -20, 0],
        opacity: [0.3, 0.7, 0.3],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

// ─── Particles config ─────────────────────────────────────────────────────

const particles = [
  { x: 8,  y: 15, size: 4, delay: 0,    duration: 3.2 },
  { x: 18, y: 72, size: 3, delay: 0.5,  duration: 4.1 },
  { x: 28, y: 38, size: 5, delay: 1.2,  duration: 3.7 },
  { x: 42, y: 85, size: 3, delay: 0.3,  duration: 4.5 },
  { x: 58, y: 22, size: 4, delay: 1.8,  duration: 3.4 },
  { x: 68, y: 60, size: 6, delay: 0.8,  duration: 5.0 },
  { x: 75, y: 10, size: 3, delay: 2.1,  duration: 3.9 },
  { x: 82, y: 45, size: 4, delay: 0.6,  duration: 4.2 },
  { x: 90, y: 80, size: 5, delay: 1.4,  duration: 3.6 },
  { x: 95, y: 30, size: 3, delay: 2.5,  duration: 4.8 },
  { x: 52, y: 5,  size: 4, delay: 1.0,  duration: 3.3 },
  { x: 35, y: 95, size: 3, delay: 1.6,  duration: 4.4 },
];

// ─── Quick links ──────────────────────────────────────────────────────────

const quickLinks = [
  { label: "Home",         href: "/"              },
  { label: "Portfolio",    href: "/#portfolio"    },
  { label: "Services",     href: "/#services"     },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact",      href: "/#contact"      },
];

// ─── 404 Page ─────────────────────────────────────────────────────────────

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-6">

      {/* ── Background particles ──────────────────────────── */}
      <div className="pointer-events-none absolute inset-0">
        {particles.map((p, i) => <Particle key={i} {...p} />)}
      </div>

      {/* ── Radial gradient backdrop ──────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(239,246,255,0.8) 0%, rgba(255,255,255,0) 70%)",
        }}
      />

      {/* ── Grid texture ─────────────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── Content ──────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center text-center">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900">
              <span className="text-[13px] font-black text-white">N</span>
            </div>
            <span className="text-[1rem] font-bold tracking-[-0.02em] text-zinc-900">
              nocsha<span className="text-zinc-400">.studio</span>
            </span>
          </Link>
        </motion.div>

        {/* Big 404 */}
        <div className="relative mb-6 select-none">
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(7rem,22vw,14rem)] font-black leading-none tracking-[-0.05em] text-zinc-900"
          >
            404
          </motion.h1>

          {/* Glowing underline */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-1 left-1/2 h-1 w-3/4 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-zinc-300 to-transparent"
          />

          {/* Badge overlay */}
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="absolute -right-4 -top-3 rounded-full border border-red-100 bg-red-50 px-3 py-1 text-xs font-bold text-red-500 shadow-sm"
          >
            Page not found
          </motion.div>
        </div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mb-3 text-[clamp(1.25rem,3vw,1.75rem)] font-extrabold tracking-[-0.025em] text-zinc-900"
        >
          Oops — this page doesn&apos;t exist
        </motion.h2>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.38 }}
          className="mb-10 max-w-[380px] text-[0.9375rem] leading-relaxed text-zinc-500"
        >
          The page you&apos;re looking for may have moved, been deleted, or never existed. Let&apos;s get you back on track.
        </motion.p>

        {/* Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mb-12 flex flex-col gap-3 sm:flex-row"
        >
          <Link
            href="/"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-6 py-3 text-[0.9375rem] font-bold text-white transition-all duration-200 hover:bg-zinc-800"
          >
            <ArrowLeft size={15} className="transition-transform duration-200 group-hover:-translate-x-0.5" />
            Back to home
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3 text-[0.9375rem] font-medium text-zinc-600 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:text-zinc-900"
          >
            Contact us
          </Link>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.55 }}
          className="mb-8 flex w-full max-w-sm items-center gap-4"
        >
          <div className="h-px flex-1 bg-zinc-100" />
          <span className="text-xs font-medium text-zinc-400">or jump to</span>
          <div className="h-px flex-1 bg-zinc-100" />
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-2"
        >
          {quickLinks.map((link, i) => (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 0.65 + i * 0.06 }}
            >
              <Link
                href={link.href}
                className="group inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-sm font-medium text-zinc-600 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:text-zinc-900"
              >
                {link.label}
                <ArrowRight
                  size={12}
                  className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* ── Bottom bar ───────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="absolute bottom-6 left-0 right-0 flex justify-center"
      >
        <p className="text-xs text-zinc-400">
          © {new Date().getFullYear()} Nocsha Studio · London, UK
        </p>
      </motion.div>

    </main>
  );
}