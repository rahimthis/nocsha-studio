"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { Project } from "@/data/projects";

// ─── Brand tokens ─────────────────────────────────────────────────────────
const BRAND = "#F5C200";   // Nocsha gold
const NAVY = "#131929";   // Nocsha navy

// ─── Scroll-triggered fade-up ─────────────────────────────────────────────
function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Divider() {
  return <div className="h-px w-full bg-[#131929]/10" />;
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#131929]/40">
      {children}
    </p>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────
export default function ProjectDetailClient({ project }: { project: Project }) {
  const accent = project.accentColor ?? BRAND;

  return (
    <main className="min-h-screen bg-white ">
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden pb-14 pt-30">
        {/* Gold ambient glow — matches Hero blobs */}
        <div className="pointer-events-none absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#F5C200] opacity-[0.08] blur-[120px]" />
        <div className="pointer-events-none absolute -right-20 top-20 h-[300px] w-[300px] rounded-full bg-[#131929] opacity-[0.03] blur-[80px]" />


        {/* ── Back nav ───────────────────────────────────────── */}
        <div className="mx-auto max-w-7xl px-4 lg:px-3 py-6">
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link
              href="/#portfolio"
              className="group inline-flex items-center gap-2 rounded-full border border-[#131929]/12 bg-[#131929]/[0.04] px-4 py-2 text-sm font-medium text-[#131929]/60 transition-all duration-200 hover:border-[#F5C200]/50 hover:bg-[#F5C200]/8 hover:text-[#131929]"
            >
              <ArrowLeft
                size={14}
                className="transition-transform duration-200 group-hover:-translate-x-1"
              />
              Back to projects
            </Link>
          </motion.div>
        </div>



        <div className="relative mx-auto max-w-7xl px-4 lg:px-3">
          {/* Category + year */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="mb-6 flex items-center gap-3"
          >
            <span
              className="rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wide"
              style={{
                borderColor: `${BRAND}45`,
                background: `${BRAND}15`,
                color: NAVY,
              }}
            >
              {project.category}
            </span>
            <span className="text-sm font-medium text-[#131929]/40">{project.year}</span>
          </motion.div>

          {/* Title — navy, tight tracking */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 text-[clamp(2.2rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[#131929]"
          >
            {project.title}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mb-9 max-w-[580px] text-[1.0625rem] leading-[1.8] text-[#131929]/55"
          >
            {project.tagline}
          </motion.p>

          {/* Tags + Live CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex flex-wrap items-center gap-3"
          >
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#131929]/12 bg-[#131929]/[0.04] px-3 py-1.5 text-[0.8125rem] font-medium text-[#131929]/60"
              >
                {tag}
              </span>
            ))}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group ml-1 inline-flex items-center gap-2 rounded-full px-5 py-2 text-[0.875rem] font-bold text-[#131929] shadow-[0_2px_12px_#F5C20030] transition-all duration-200 hover:opacity-85 hover:shadow-[0_4px_20px_#F5C20045]"
                style={{ background: BRAND }}
              >
                View live site
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── Thumbnail ─────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-20 max-w-7xl h-full  px-4 lg:px-3 mt-10"
      >
        <div
          className="relative  h-[42vh] md:h-[55vh] lg:h-[80vh] overflow-hidden rounded-2xl border border-[#131929]/10 shadow-[0_8px_48px_#13192910]"
        >

          <Image
            fill
            src={project.coverImage}
            alt={`${project.title} preview`}
            className="object-cover object-center"
            priority
            sizes="(max-width: 768px) 100vw, 1280px"
          />

          {/* Soft bottom fade into white page */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/60 to-transparent" />
        </div>
      </motion.div>

      {/* ── Body ──────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 lg:px-3 pb-32">
        <div className="flex flex-col gap-16">

          {/* Problem */}
          <FadeUp>
            <Divider />
            <div className="grid grid-cols-1 gap-6 pt-12 md:grid-cols-[200px_1fr]">
              <Label>The Problem</Label>
              <p className="text-[1.0625rem] leading-[1.85] text-[#131929]/60">
                {project.problem}
              </p>
            </div>
          </FadeUp>

          {/* Solution */}
          <FadeUp>
            <Divider />
            <div className="grid grid-cols-1 gap-6 pt-12 md:grid-cols-[200px_1fr]">
              <Label>The Solution</Label>
              <p className="text-[1.0625rem] leading-[1.85] text-[#131929]/60">
                {project.solution}
              </p>
            </div>
          </FadeUp>

          {/* Features */}
          <FadeUp>
            <Divider />
            <div className="pt-12">
              <Label>Key Features</Label>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {project.features.map((feat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="group rounded-2xl border border-[#131929]/10 bg-[#131929]/[0.02] p-6 transition-all duration-200 hover:border-[#F5C200]/40 hover:bg-[#F5C200]/[0.04] hover:shadow-[0_4px_24px_#F5C20015]"
                  >
                    <div
                      className="mb-4 text-[11px] font-bold tracking-[0.1em]"
                      style={{ color: BRAND }}
                    >
                      0{i + 1}
                    </div>
                    <h3 className="mb-2.5 text-[0.9375rem] font-bold text-[#131929]">
                      {feat.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#131929]/55">
                      {feat.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* Results */}
          <FadeUp>
            <Divider />
            <div className="relative pt-12">
              <div className="pointer-events-none absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-[#F5C200] opacity-[0.06] blur-[80px]" />
              <Label>Results</Label>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#131929]/10 bg-[#131929]/8 lg:grid-cols-4">
                {project.results.map((r, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.93 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{ duration: 0.45, delay: i * 0.07 }}
                    className="flex flex-col gap-2.5 bg-white px-8 py-9"
                  >
                    <span
                      className="text-[2.75rem] font-extrabold leading-none tracking-[-0.04em]"
                      style={{ color: BRAND }}
                    >
                      {r.metric}
                    </span>
                    <span className="text-sm leading-snug text-[#131929]/50">
                      {r.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* Services */}
          <FadeUp>
            <Divider />
            <div className="grid grid-cols-1 gap-6 pt-12 md:grid-cols-[200px_1fr]">
              <Label>Services Delivered</Label>
              <div className="flex flex-col gap-3">
                {project.services.map((svc) => (
                  <div
                    key={svc}
                    className="flex items-center gap-3 text-[0.9375rem] text-[#131929]"
                  >
                    <span
                      className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                      style={{ background: `${BRAND}25` }}
                    >
                      <Check size={10} style={{ color: NAVY }} strokeWidth={3.5} />
                    </span>
                    {svc}
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* ── CTA Banner ────────────────────────────────── */}
          <FadeUp className="mt-8">
            <div className="relative overflow-hidden rounded-2xl border border-[#F5C200]/25 bg-[#F5C200]/[0.04] px-8 py-14 text-center md:px-16">
              {/* Gold top accent line */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background: `linear-gradient(90deg, transparent 10%, ${BRAND}80 50%, transparent 90%)`,
                }}
              />
              {/* Soft gold glow blob top */}
              <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5C200] opacity-[0.12] blur-[70px]" />

              <h2 className="mb-4 text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold tracking-[-0.03em] text-[#131929]">
                Want results like this for your business?
              </h2>
              <p className="mx-auto mb-10 max-w-[460px] text-base leading-relaxed text-[#131929]/55">
                Let&apos;s build a website that actually works — not just one that looks nice.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {/* Primary — gold fill, navy text */}
                <Link
                  href="/#contact"
                  className="group inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-[0.9375rem] font-bold text-[#131929] shadow-[0_2px_16px_#F5C20035] transition-all duration-200 hover:opacity-88 hover:shadow-[0_4px_24px_#F5C20050]"
                  style={{ background: BRAND }}
                >
                  Start a project
                  <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                {/* Outline — navy border */}
                <Link
                  href="/#portfolio"
                  className="group inline-flex items-center gap-2 rounded-xl border border-[#131929]/20 bg-white px-7 py-3.5 text-[0.9375rem] font-medium text-[#131929]/70 transition-all duration-200 hover:border-[#131929]/40 hover:text-[#131929]"
                >
                  <ArrowLeft size={14} className="transition-transform duration-200 group-hover:-translate-x-1" />
                  Back to projects
                </Link>
              </div>
            </div>
          </FadeUp>

        </div>
      </div>
    </main>
  );
}