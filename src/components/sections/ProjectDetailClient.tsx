"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { Project } from "@/data/projects";

// ─── Reusable scroll-triggered fade-up ───────────────────────────────────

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
  return <div className="h-px w-full bg-zinc-800/60" />;
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-600">
      {children}
    </p>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────

export default function ProjectDetailClient({ project }: { project: Project }) {
  return (
    <main className="min-h-screen ">

      {/* ── Back nav ───────────────────────────────────────── */}
      <div className="mx-auto max-w-[1280px] px-6 pt-8">
        <motion.div
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/#portfolio"
            className="group inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-200"
          >
            <ArrowLeft
              size={15}
              className="transition-transform duration-200 group-hover:-translate-x-1"
            />
            Back to projects
          </Link>
        </motion.div>
      </div>

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden pb-20 pt-12">
        {/* Ambient glow */}
        <div
          className="pointer-events-none absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full opacity-[0.15] blur-[130px]"
          style={{ background: project.accentColor }}
        />

        <div className="relative mx-auto max-w-[1280px] px-6">
          {/* Category + year row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="mb-6 flex items-center gap-3"
          >
            <span
              className="rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wide"
              style={{
                borderColor: `${project.accentColor}45`,
                background: `${project.accentColor}18`,
                color: project.accentColor,
              }}
            >
              {project.category}
            </span>
            <span className="text-sm text-zinc-600">{project.year}</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-zinc-50"
          >
            {project.title}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mb-9 max-w-[580px] text-[1.0625rem] leading-[1.8] text-zinc-400"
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
                className="rounded-full border border-zinc-700/60 bg-zinc-800/70 px-3 py-1.5 text-[0.8125rem] font-medium text-zinc-400"
              >
                {tag}
              </span>
            ))}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group ml-1 inline-flex items-center gap-2 rounded-full px-5 py-2 text-[0.875rem] font-bold text-black transition-opacity hover:opacity-85"
                style={{ background: project.accentColor }}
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

      {/* ── Cover mockup ──────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-24 max-w-[1280px] px-6"
      >
        <div
          className="relative overflow-hidden rounded-2xl border border-zinc-800/60"
          style={{ aspectRatio: "16 / 8" }}
        >
          {/* 
            Replace the two divs below with your real image:
            <Image
              fill
              src={project.coverImage}
              alt={project.title}
              className="object-cover"
              priority
            />
          */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(130deg, ${project.accentColor}12 0%, ${project.accentColor}24 45%, #0a0a0a 100%)`,
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 58% 40%, ${project.accentColor}28 0%, transparent 60%)`,
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-700">
              Project mockup — {project.title}
            </span>
          </div>
        </div>
      </motion.div>

      {/* ── Body content ──────────────────────────────────── */}
      <div className="mx-auto max-w-[1280px] px-6 pb-32">
        <div className="flex flex-col gap-16">

          {/* Problem */}
          <FadeUp>
            <Divider />
            <div className="grid grid-cols-1 gap-6 pt-12 md:grid-cols-[200px_1fr]">
              <Label>The Problem</Label>
              <p className="text-[1.0625rem] leading-[1.85] text-zinc-400">
                {project.problem}
              </p>
            </div>
          </FadeUp>

          {/* Solution */}
          <FadeUp>
            <Divider />
            <div className="grid grid-cols-1 gap-6 pt-12 md:grid-cols-[200px_1fr]">
              <Label>The Solution</Label>
              <p className="text-[1.0625rem] leading-[1.85] text-zinc-400">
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
                    className="rounded-2xl border border-zinc-800/60 bg-zinc-900/50 p-6 transition-colors duration-200 hover:border-zinc-700"
                  >
                    <div
                      className="mb-4 text-[11px] font-bold tracking-[0.1em]"
                      style={{ color: project.accentColor, opacity: 0.75 }}
                    >
                      0{i + 1}
                    </div>
                    <h3 className="mb-2.5 text-[0.9375rem] font-bold text-zinc-100">
                      {feat.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-500">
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
              {/* Corner glow */}
              <div
                className="pointer-events-none absolute -bottom-12 -right-12 h-64 w-64 rounded-full opacity-[0.08] blur-[80px]"
                style={{ background: project.accentColor }}
              />
              <Label>Results</Label>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-800/40 lg:grid-cols-4">
                {project.results.map((r, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.93 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{ duration: 0.45, delay: i * 0.07 }}
                    className="flex flex-col gap-2.5 bg-[#0e0e0e] px-8 py-9"
                  >
                    <span
                      className="text-[2.75rem] font-extrabold leading-none tracking-[-0.04em]"
                      style={{ color: project.accentColor }}
                    >
                      {r.metric}
                    </span>
                    <span className="text-sm leading-snug text-zinc-500">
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
                    className="flex items-center gap-3 text-[0.9375rem] text-zinc-300"
                  >
                    <span
                      className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                      style={{ background: `${project.accentColor}22` }}
                    >
                      <Check
                        size={10}
                        style={{ color: project.accentColor }}
                        strokeWidth={3.5}
                      />
                    </span>
                    {svc}
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* CTA */}
          <FadeUp className="mt-8">
            <div className="relative overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-900/50 px-8 py-14 text-center md:px-16">
              {/* Top accent line */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background: `linear-gradient(90deg, transparent 10%, ${project.accentColor}60 50%, transparent 90%)`,
                }}
              />
              {/* Top glow blob */}
              <div
                className="pointer-events-none absolute left-1/2 top-0 h-48 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.12] blur-[70px]"
                style={{ background: project.accentColor }}
              />

              <h2 className="mb-4 text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold tracking-[-0.03em] text-zinc-50">
                Want results like this for your business?
              </h2>
              <p className="mx-auto mb-10 max-w-[460px] text-base leading-relaxed text-zinc-500">
                Let&apos;s build a website that actually works — not just one
                that looks nice.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-[0.9375rem] font-bold text-black transition-opacity hover:opacity-88"
                  style={{ background: project.accentColor }}
                >
                  Start a project
                  <ArrowUpRight size={15} />
                </Link>
                <Link
                  href="/#portfolio"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-7 py-3.5 text-[0.9375rem] font-medium text-zinc-400 transition-all hover:border-zinc-500 hover:text-zinc-100"
                >
                  See more work
                </Link>
              </div>
            </div>
          </FadeUp>

        </div>
      </div>
    </main>
  );
}