"use client";

import { motion } from "framer-motion";
import { Calendar, Layers, Code, Rocket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";


const steps = [
  {
    number: "01",
    icon: Calendar,
    title: "Discovery",
    subtitle: "Understanding your goals",
    bullets: ["Business goal alignment", "Competitor analysis", "Current website audit"],
    description:
      "We start with a call to understand your clinic or fitness brand — your goals, target patients, and what's holding your current site back.",
    bg: "bg-[#FFF8E7]",
    border: "border-[#F5C200]/30",
  },
  {
    number: "02",
    icon: Layers,
    title: "Design",
    subtitle: "Modern UI/UX mockup",
    bullets: ["Mobile-first wireframes", "Brand colour system", "Client revisions"],
    description:
      "We create a clean, modern mockup tailored to your brand — conversion-focused and built to earn patient trust from the first scroll.",
    bg: "bg-[#F0FDF4]",
    border: "border-green-200",
  },
  {
    number: "03",
    icon: Code,
    title: "Development",
    subtitle: "Fast & clean build",
    bullets: ["Next.js + Tailwind code", "Booking system setup", "SEO & schema markup"],
    description:
      "Your approved design gets built in fast, clean code with booking integration, contact forms, and speed optimisation baked in.",
    bg: "bg-[#F0F9FF]",
    border: "border-blue-200",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch",
    subtitle: "Go live & grow",
    bullets: ["Domain & hosting setup", "Google submission", "30-day support"],
    description:
      "We go live, connect your domain, submit to Google, and provide 30 days of post-launch support so nothing is left unfinished.",
    bg: "bg-[#F5F3FF]",
    border: "border-purple-200",
  },
];

const avatars = [
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=48&h=48&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=48&h=48&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=48&h=48&fit=crop&crop=face",
];

export default function Process() {
  return (
    <section id="process" className="relative bg-white py-24 lg:py-32 overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 lg:px-3">

         {/* ── Header ── */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#F5C200]/12 border border-[#F5C200]/30 px-4 py-1.5 rounded-full mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5C200] animate-pulse" />
            <span className="text-sm font-semibold text-[#131929]">
              Our Process
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-5xl lg:text-6xl font-bold text-[#131929] leading-[1.08] tracking-tight"
          >
           From Strategy{" "} <br className="block md:hidden" />
            <span className="text-[#F5C200]">To Launch</span>
          
          </motion.h2>
        </div>

        {/* ── Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`
                  group rounded-3xl border p-6 flex flex-col gap-5
                  cursor-default transition-all duration-300
                  hover:-translate-y-2 hover:shadow-xl hover:shadow-[#131929]/08
                  hover:border-[#F5C200]/50
                  ${step.bg} ${step.border}
                `}
              >
                {/* Number */}
                <span className="text-[22px] font-black text-[#131929]/25 leading-none">
                  {step.number}
                </span>

                {/* Icon + title */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#131929]/08 shadow-sm flex items-center justify-center shrink-0 group-hover:bg-[#131929] group-hover:border-[#131929] transition-all duration-300">
                    <Icon className="w-5 h-5 text-[#F5C200]" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-bold text-[#131929] leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-[12px] text-[#131929]/45 font-medium">
                      {step.subtitle}
                    </p>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2">
                  {step.bullets.map((b, j) => (
                    <li key={j} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F5C200] shrink-0" />
                      <span className="text-[13px] text-[#131929]/65 font-medium">{b}</span>
                    </li>
                  ))}
                </ul>

                {/* Description */}
                <p className="text-[13px] text-[#131929]/50 leading-relaxed mt-auto">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* ── Bottom CTA banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-[#131929] rounded-3xl px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          {/* Left — avatars + text */}
          <div className="flex flex-col md:flex-row items-center gap-4 ">
            <div className="flex -space-x-2.5">
              {avatars.map((src, i) => (
                <Image
                  key={i}
                  src={src}
                  alt="Client"
                  width={50}
                  height={50}
                  unoptimized
                  className="w-12 h-12 rounded-full border-2 border-[#131929] object-cover"
                />
              ))}
            </div>
            <p className="text-[15px] text-white text-center md:text-left font-medium ml-5 md:ml-0">
              Join clinics & fitness brands that{" "}
              <span className="font-bold text-[#F5C200]">Prioritise Growth</span>
            </p>
          </div>

          {/* Right — CTA */}
          {/* <Link
            href="#contact"
            className="group/btn relative inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F5C200] text-[#131929] text-[14px] font-bold overflow-hidden transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shrink-0"
          >
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
            <span className="relative z-10">Book Strategy Call</span>
            <svg
              className="relative z-10 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link> */}
          <Button href="#portfolio" label="Book Strategy Call" variant="secondary" />
        </motion.div>

      </div>
    </section>
  );
}