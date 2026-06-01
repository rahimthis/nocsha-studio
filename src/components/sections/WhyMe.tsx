"use client";

import { motion } from "framer-motion";
import { Zap, Smartphone, CalendarCheck, SearchCheck } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Fast Loading Speeds",
    description:
      "Losing 3 seconds means losing 50% of patient interest. We optimize every site for sub-second load times.",
    stat: "95+",
    statLabel: "PageSpeed Score",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Layouts",
    description:
      "Over 75% of fitness & physio searches happen on smartphones. We build seamless thumb-driven navigation.",
    stat: "75%",
    statLabel: "Mobile Traffic",
  },
  {
    icon: CalendarCheck,
    title: "Integrated Booking Systems",
    description:
      "Avoid constant phone calls. Give clients a direct live timetable to reserve their slots in under 10 seconds.",
    stat: "24/7",
    statLabel: "Auto Bookings",
  },
  {
    icon: SearchCheck,
    title: "Local SEO Covered",
    description:
      "We embed Schema.org clinical markup, accelerating your rankings in local Google Maps searches.",
    stat: "3x",
    statLabel: "More Visibility",
  },
];

export default function WhyMe() {
  return (
    <section
      id="why"
      className="relative bg-white py-24 lg:py-32 overflow-hidden"
    >
      {/* Dot grid — same as Services */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: "radial-gradient(circle, #131929 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* Glow blobs — same as Services */}
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-[#F5C200] opacity-[0.06] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[400px] bg-[#F5C200] opacity-[0.06] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        {/* ── Header ── */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#F5C200]/12 border border-[#F5C200]/30 px-4 py-1.5 rounded-full mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5C200] animate-pulse" />
            <span className="text-[13px] font-semibold text-[#131929]">
              Why Work With Me
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-[36px] md:text-[44px] font-bold text-[#131929] leading-[1.1] tracking-tight mb-4"
          >
            Built different.
            <br />
            <span className="relative inline-block">
              Results
              <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 8" fill="none">
                <path d="M1 5 Q50 1 100 5 Q150 9 199 5" stroke="#F5C200" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
              </svg>
            </span>{" "}
            <span className="text-[#F5C200]">you can measure.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[16px] text-[#131929]/50 leading-relaxed"
          >
            We focus strictly on medical and fitness businesses — we understand
            patient anxieties, class timetables, and booking CRMs.
          </motion.p>
        </div>

        {/* ── Bento grid — Services card style ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

          {/* Card 1 — 5 col */}
          {[
            { col: "lg:col-span-5", delay: 0.0 },
            { col: "lg:col-span-7", delay: 0.1 },
            { col: "lg:col-span-7", delay: 0.2 },
            { col: "lg:col-span-5", delay: 0.3 },
          ].map(({ col, delay }, i) => {
            const f = features[i];
            const Icon = f.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay, duration: 0.5 }}
                className={`${col} group relative bg-[#F8F9FB] hover:bg-white rounded-3xl border border-gray-200 hover:border-[#F5C200] p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_16px_48px_rgba(19,25,41,0.10)] hover:-translate-y-1.5 cursor-default overflow-hidden`}
              >
                {/* Watermark number */}
                <span className="absolute top-5 right-6 text-[64px] font-black text-[#131929]/[0.03] leading-none select-none">
                  0{i + 1}
                </span>

                <div>
                  {/* Icon — same as Services */}
                  <div className="w-14 h-14 rounded-2xl bg-white border border-[#131929]/08 group-hover:bg-[#131929] group-hover:border-[#131929] flex items-center justify-center mb-6 transition-all duration-300 shadow-sm">
                    <Icon className="w-6 h-6 text-[#F5C200]" strokeWidth={1.75} />
                  </div>

                  <h3 className="text-[18px] font-bold text-[#131929] mb-3 leading-snug">
                    {f.title}
                  </h3>

                  <p className="text-[14px] text-[#131929]/50 leading-relaxed mb-8">
                    {f.description}
                  </p>
                </div>

                {/* Stat — bottom */}
                <div className="flex items-end gap-3 pt-5 border-t border-[#131929]/06 group-hover:border-[#F5C200]/20 transition-colors duration-300">
                  <span className="text-[44px] font-black text-[#131929] group-hover:text-[#F5C200] leading-none tracking-tight transition-colors duration-300">
                    {f.stat}
                  </span>
                  <span className="text-[13px] text-[#131929]/35 font-semibold mb-1.5">
                    {f.statLabel}
                  </span>
                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}