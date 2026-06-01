"use client";

import { SERVICES } from "@/data/data";
import { motion } from "framer-motion";
import {
  Code,
  Layers,
  CalendarRange,
  Target,
  Zap,
  HelpCircle,
  CheckCircle,
  ArrowUpRight,
  Video,
  type LucideIcon,
} from "lucide-react";
import Button from "../ui/Button";

// ── Icon map ──
function getIcon(name: string): LucideIcon {
  const map: Record<string, LucideIcon> = {
    Code,
    Layers,
    CalendarRange,
    Target,
    Zap,
  };
  return map[name] ?? HelpCircle;
}

// ── Animation variants ──
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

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

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* ── Section header ── */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#F5C200]/12 border border-[#F5C200]/30 px-4 py-1.5 rounded-full mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5C200] animate-pulse" />
            <span className="text-[13px] font-semibold text-[#131929]">
              Our Services
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-[36px] md:text-[44px] font-bold text-[#131929] leading-[1.1] tracking-tight mb-4"
          >
            Aesthetics & Automations
            <br />
            <span className="text-[#F5C200]">Built For Growth</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-[16px] text-[#131929]/50 leading-relaxed"
          >
            We don't do generic templates. We live and breathe design for
            professional health, wellness, and performance clinics.
          </motion.p>
        </div>

        {/* ── Services grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Service cards */}
          {SERVICES.map((service, index) => {
            const Icon = getIcon(service.iconName);
            return (
              <motion.div
                key={service.id}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                // variants={fadeUp}
                className="group relative bg-[#F8F9FB] hover:bg-white rounded-3xl border border-gray-200 hover:border-[#F5C200] p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_16px_48px_rgba(19,25,41,0.10)] hover:-translate-y-1.5 cursor-default"
              >
                {/* Icon */}
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-white border border-[#131929]/08 group-hover:bg-[#131929] group-hover:border-[#131929] flex items-center justify-center mb-6 transition-all duration-300 shadow-sm">
                    <Icon className="w-6 h-6 text-[#F5C200] stroke-[1.75]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-[18px] font-bold text-[#131929] mb-3 group-hover:text-[#131929] transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[14px] text-[#131929]/50 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Benefits */}
                  <div className="space-y-2.5 border-t border-[#131929]/06 pt-5 mb-6">
                    {service.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-[#F5C200] mt-0.5 shrink-0" />
                        <span className="text-[13px] text-[#131929]/65 leading-snug font-medium">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Micro CTA */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#131929]/40 group-hover:text-[#F5C200] transition-colors duration-200"
                >
                  Request Consultation
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            );
          })}

          {/* ── CTA card (dark) ── */}
          <motion.div
            custom={SERVICES.length}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            // variants={fadeUp}
            className="bg-[#131929] rounded-3xl p-8 flex flex-col justify-between shadow-[0_16px_48px_rgba(19,25,41,0.18)]"
          >
            <div>
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-[#F5C200]/10 border border-[#F5C200]/20 flex items-center justify-center mb-6">
                <HelpCircle className="w-6 h-6 text-[#F5C200] stroke-[1.75]" />
              </div>

              <h3 className="text-[20px] font-bold text-white leading-snug mb-4">
                Not sure which setup aligns with your workflow?
              </h3>

              <p className="text-[14px] text-white/45 leading-relaxed mb-8">
                Send us a link to your current website. We'll record a free,
                personalised 5-minute video auditing your load times and
                booking friction.
              </p>

              {/* Checklist */}
              <div className="space-y-2.5 mb-8">
                {[
                  "Free — no commitment needed",
                  "Personalised screen recording",
                  "Delivered within 24 hours",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#F5C200] shrink-0" />
                    <span className="text-[13px] text-white/60 font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA button */}
            <Button
              href="#contact"
              label="Request Free Video Audit"
              variant="primary"
            //   size="md"
              className="w-full justify-center"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}


// "use client";

// import { useRef } from "react";
// import { motion, useInView } from "framer-motion";
// import Image from "next/image";
// import Link from "next/link";
// import { ArrowUpRight } from "lucide-react";

// // ── Service data ─────────────────────────────
// const services = [
//   {
//     id: "uiux",
//     title: "UI/UX Design",
//     image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
//   },
//   {
//     id: "brand",
//     title: "Brand Design",
//     image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800",
//   },
//   {
//     id: "web",
//     title: "Web Design & Development",
//     image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
//   },
//   {
//     id: "saas",
//     title: "SaaS Design",
//     image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800",
//   },
//   {
//     id: "webflow",
//     title: "Webflow Design & Development",
//     image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800",
//   },
//   {
//     id: "mvp",
//     title: "MVP Development",
//     image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800",
//   },
// ];

// // ── Card ─────────────────────────────────────
// function ServiceCard({ service, index }: any) {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-80px" });

//   return (
//     <motion.div
//       ref={ref}
//       initial={{ opacity: 0, y: 25 }}
//       animate={inView ? { opacity: 1, y: 0 } : {}}
//       transition={{ duration: 0.6, delay: index * 0.05 }}
//       className="group relative bg-[#f6f6f6] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
//     >
//       {/* Title */}
//       <div className="p-6 pb-2 flex items-start justify-between">
//         <h3 className="text-[17px] font-semibold text-[#111827] leading-snug max-w-[80%]">
//           {service.title}
//         </h3>

//         <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
//           <ArrowUpRight className="w-4 h-4 text-black" />
//         </div>
//       </div>

//       {/* Image area */}
//       <div className="relative h-[220px] mx-4 mb-4 rounded-xl overflow-hidden">
//         <Image
//           src={service.image}
//           alt={service.title}
//           fill
//           className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
//         />
//       </div>
//     </motion.div>
//   );
// }

// // ── Main Section ─────────────────────────────
// export default function Services() {
//   return (
//     <section className="bg-white py-24">
//       <div className="max-w-7xl mx-auto px-6">

//         {/* Header */}
//         <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
//           <div>
//             <p className="text-[12px] tracking-[0.2em] uppercase text-yellow-500 font-semibold mb-3">
//               Services
//             </p>
//             <h2 className="text-4xl md:text-5xl font-bold text-[#111827] leading-tight">
//               Our award winning <br /> digital services
//             </h2>
//             <p className="text-gray-500 mt-4 max-w-md">
//               We design and build high-converting digital experiences for modern businesses.
//             </p>
//           </div>

//           <Link
//             href="/contact"
//             className="px-6 py-3 rounded-full bg-black text-white text-sm font-medium hover:bg-yellow-400 hover:text-black transition"
//           >
//             Contact us
//           </Link>
//         </div>

//         {/* Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {services.map((service, i) => (
//             <ServiceCard key={service.id} service={service} index={i} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }