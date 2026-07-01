"use client";

import { SERVICES } from "@/data/data";
import { motion } from "framer-motion";
import {
  Code,
  Palette,
  RefreshCw,
  LayoutTemplate,
  MonitorSmartphone,
  CalendarRange,
  ArrowUpRight,
  HelpCircle,
  type LucideIcon,
} from "lucide-react";
import Button from "../ui/Button";

// ── Icon map ──
function getIcon(name: string): LucideIcon {
  const map: Record<string, LucideIcon> = {
    Code,
    Palette,
    RefreshCw,
    LayoutTemplate,
    MonitorSmartphone,
    CalendarRange,
  };

  return map[name] ?? HelpCircle;
}

// ── Animation variants ──
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" } as const,
  }),
};

function scrollToContact() {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #131929 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Yellow glow — top right */}
      <div className="absolute top-50 right-0 w-[500px] h-[400px] bg-[#F5C200] opacity-[0.06] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-50 left-0 w-[500px] h-[400px] bg-[#F5C200] opacity-[0.06] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-3">

        {/* ── Section header ── */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#F5C200]/12 border border-[#F5C200]/30 px-4 py-1.5 rounded-full mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5C200] animate-pulse" />
            <span className="text-sm font-semibold text-[#131929]">
              Our Services
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .5 }}
            className="text-5xl lg:text-6xl font-bold leading-tight text-[#131929]"
          >
            Digital Services
            <br />
            <span className="text-[#F5C200]">
              Designed For Growth
            </span>
          </motion.h2>

          {/* <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: .15 }}
            className="mt-6 text-lg  text-[#131929]/60"
          >
            We design and build modern websites that help businesses create
            better first impressions, generate more leads, and grow online.
          </motion.p> */}
        </div>

        {/* ── Services grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

          {SERVICES.map((service, index) => {

            const Icon = getIcon(service.iconName);

            return (

              <motion.div
                key={service.id}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                onClick={scrollToContact}          

                className="group relative rounded-3xl border border-[#F5C200]/40 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#F5C200] hover:shadow-[0_25px_60px_rgba(0,0,0,.08)]"
              >

                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8F9FB] transition-all duration-300 group-hover:bg-[#F5C200]">

                  <Icon className="h-6 w-6 text-[#131929]" />

                </div>

                <h3 className="mb-4 text-2xl font-bold text-[#131929]">
                  {service.title}
                </h3>

                <p className="mb-8 leading-7 text-[#131929]/60">
                  {service.description}
                </p>

                <div className="flex items-center justify-between border-t border-gray-100 pt-6">

                  <span className="text-sm font-semibold text-[#131929]/60 group-hover:text-[#131929] transition-colors">
                    Learn More
                  </span>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8F9FB] transition-all duration-300 group-hover:bg-[#F5C200]">

                    <ArrowUpRight className="h-4 w-4 text-[#131929]" />

                  </div>

                </div>

              </motion.div>

            );

          })}

        </div>
      </div>
    </section>
  );
}
