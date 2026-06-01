"use client";

import Link from "next/link";
import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Plus } from "lucide-react";
import { projects, type Project } from "@/data/projects";

// ─── Scroll-triggered hero card ───────────────────────────────────────────

function HeroCardAnimated({
  project,
  delay = 0,
}: {
  project: Project;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <HeroCard project={project} />
    </motion.div>
  );
}

// ─── Scroll-triggered pair row ────────────────────────────────────────────

function PairRowAnimated({
  left,
  right,
}: {
  left: Project;
  right: Project;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 36, x: -12 }}
        animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <PairCard project={left} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 36, x: 12 }}
        animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
        transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <PairCard project={right} />
      </motion.div>
    </div>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────

export default function Portfolio() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-40px" });

  return (
    <section id="portfolio" className="relative overflow-hidden py-28 bg-secondary">
      {/* Subtle dot-grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
      // style={{
      //   backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
      //   backgroundSize: "40px 40px",
      // }}
      />

      <div className="relative mx-auto max-w-7xl">

        {/* ── Section header ──────────────────────────────────── */}
        {/* <div ref={headerRef} className="mb-20">
          <motion.span
            initial={{ opacity: 0, x: -14 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.45 }}
            className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-600"
          >
            <span className="h-px w-8 bg-zinc-700" />
            Selected Work
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-zinc-50"
          >
            Projects that drive
            <br />
            <span className="text-zinc-500">real results</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="max-w-[460px] text-base leading-[1.75] text-zinc-500"
          >
            Every project solves a real business problem — more bookings, more
            clients, more revenue.
          </motion.p>
        </div> */}

        {/* ── Project card rows ───────────────────────────────── */}
        <div className="flex flex-col gap-4">
          {/* 1. Physiotherapy — full-width hero */}
          <HeroCardAnimated project={projects[0]} delay={0} />

          {/* 2 & 3. Fitness + Dental — side-by-side */}
          <PairRowAnimated left={projects[1]} right={projects[2]} />
          {/* <PairRowAnimated left={projects[3]} right={projects[4]} /> */}

          {/* 4. Online Coach — full-width hero */}
          {/* <HeroCardAnimated project={projects[3]} delay={0} /> */}

          {/* 5. Wellness & Spa — full-width hero */}
          {/* <HeroCardAnimated project={projects[4]} delay={0} /> */}
        </div>


      </div>
    </section>
  );
}

// ─── Hero Card (full-width) ────────────────────────────────────────────────

function HeroCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/${project.slug}`}
      className="group block overflow-hidden "
    >
      {/* ── Image area ── */}
      <div
        className="relative  w-full overflow-hidden"
        style={{ backgroundColor: `${project.accentColor}14` }}
      >
        {/* Atmospheric glow */}
        {/* <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 58% 35%, ${project.accentColor}30 0%, transparent 62%)`,
          }}
        /> */}

        <div className="relative h-[83vh] w-full">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>

        <div
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          style={{
            background: `linear-gradient(130deg, ${project.accentColor}0d 0%, ${project.accentColor}1e 45%, #0a0a0a 100%)`,
          }}
        />

        {/* Hover darken overlay */}
        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/8" />

        {/* Year pill */}
        <span className="absolute left-5 top-5 rounded-full border border-white/[0.08] bg-black/40 px-3 py-1 text-[11px] font-medium text-white/50 backdrop-blur-md">
          {project.year}
        </span>

        {/* Category pill */}
        <span
          className="absolute right-5 top-5 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md"
          style={{
            borderColor: `${project.accentColor}35`,
            background: `${project.accentColor}18`,
            color: project.accentColor,
          }}
        >
          {project.category}
        </span>

        {/* Plus CTA */}
        <motion.div
          className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-xl"
          initial={{ opacity: 0, scale: 0.65 }}
          whileHover={{ scale: 1.08 }}
          animate={{ opacity: 0, scale: 0.65 }}
          variants={{
            rest: { opacity: 0, scale: 0.65 },
            hover: { opacity: 1, scale: 1 },
          }}
          style={{ originX: 0.5, originY: 0.5 }}
        >
          <Plus size={18} strokeWidth={2.5} />
        </motion.div>

        {/* Simpler plus via CSS group-hover */}
        <div className="absolute bottom-5 right-5 flex h-11 w-11 scale-75 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-xl transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
          <Plus size={18} strokeWidth={2.5} />
        </div>
      </div>

      {/* ── Meta ── */}
      <div className="flex flex-col gap-4  py-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h3 className="mb-2 text-[1.375rem] font-bold leading-tight tracking-[-0.02em] text-zinc-50 transition-colors duration-200 group-hover:text-white">
            {project.title}
          </h3>
          <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-zinc-500">
            {project.tagline}
          </p>
        </div>
        <div className="flex flex-shrink-0 flex-wrap gap-2 sm:justify-end">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-zinc-700/60 bg-zinc-800/70 px-3 py-1 text-[0.8125rem] font-medium text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

// ─── Pair Card (half-width) ────────────────────────────────────────────────

function PairCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/${project.slug}`}
      className="group block overflow-hidden rounded-2xl border border-zinc-800/70 bg-zinc-900/50 backdrop-blur-sm transition-all duration-300 hover:border-zinc-700 hover:shadow-2xl"
    >
      {/* ── Image ── */}
      <div
        className="relative aspect-[4/3] w-full overflow-hidden"
        style={{ backgroundColor: `${project.accentColor}12` }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 50% 28%, ${project.accentColor}28 0%, transparent 65%)`,
          }}
        />
        <div
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          style={{
            background: `linear-gradient(130deg, ${project.accentColor}0d 0%, ${project.accentColor}1e 50%, #0a0a0a 100%)`,
          }}
        />
        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/8" />

        {/* Year pill */}
        <span className="absolute left-4 top-4 rounded-full border border-white/[0.08] bg-black/40 px-2.5 py-0.5 text-[11px] font-medium text-white/50 backdrop-blur-md">
          {project.year}
        </span>

        {/* Category pill */}
        <span
          className="absolute right-4 top-4 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-md"
          style={{
            borderColor: `${project.accentColor}35`,
            background: `${project.accentColor}18`,
            color: project.accentColor,
          }}
        >
          {project.category}
        </span>

        {/* Plus CTA */}
        <div className="absolute bottom-4 right-4 flex h-10 w-10 scale-75 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
          <Plus size={16} strokeWidth={2.5} />
        </div>
      </div>

      {/* ── Meta ── */}
      <div className="flex flex-col gap-3 px-6 py-5">
        <div>
          <h3 className="mb-1.5 text-[1.125rem] font-bold tracking-[-0.015em] text-zinc-50 transition-colors group-hover:text-white">
            {project.title}
          </h3>
          <p className="text-[0.875rem] leading-relaxed text-zinc-500">{project.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-zinc-700/60 bg-zinc-800/70 px-2.5 py-0.5 text-[0.75rem] font-medium text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}