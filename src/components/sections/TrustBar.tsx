"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  Zap,
  CalendarCheck,
  SearchCheck,
  ShieldCheck,
  TrendingUp,
  Clock,
  Globe,
} from "lucide-react";

const trustItems = [
  { icon: Zap, label: "Fast Loading", value: "95+ Score" },
  { icon: Smartphone, label: "Mobile Responsive", value: "All Devices" },
  { icon: CalendarCheck, label: "Booking Systems", value: "24/7 Active" },
  { icon: SearchCheck, label: "SEO Optimised", value: "3x Visibility" },
  { icon: ShieldCheck, label: "Conversion Focused", value: "+40% Bookings" },
  { icon: TrendingUp, label: "Results Driven", value: "Guaranteed" },
  { icon: Clock, label: "Fast Delivery", value: "1–3 Weeks" },
  { icon: Globe, label: "Europe-Wide", value: "Remote Ready" },
];

function Pill({ icon: Icon, label, value }: any) {
  return (
    <div className="group flex items-center gap-3 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.07] hover:border-[#F5C200]/30 rounded-full px-5 py-2.5 mx-3 shrink-0 transition-all duration-300">
      <div className="w-7 h-7 rounded-full bg-[#F5C200]/10 border border-[#F5C200]/20 flex items-center justify-center">
        <Icon className="w-3.5 h-3.5 text-[#F5C200]" />
      </div>

      <span className="text-[13px] font-semibold text-white/60 whitespace-nowrap">
        {label}
      </span>

      <div className="w-px h-3.5 bg-white/10" />

      <span className="text-[12px] font-bold text-[#F5C200]/80 whitespace-nowrap">
        {value}
      </span>
    </div>
  );
}

export default function TrustBar() {
  const duplicatedItems = [...trustItems, ...trustItems];

  return (
    <section className="relative bg-[#131929] overflow-hidden">

      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F5C200]/50 to-transparent" />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[100px] bg-[#F5C200] opacity-[0.05] blur-[90px] rounded-full" />

      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-[#131929] to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-[#131929] to-transparent" />

      <div className="py-6 overflow-hidden">
        <motion.div
          className="flex w-max"
          animate={{
            x: ["-50%", "0%"], // LEFT → RIGHT
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {duplicatedItems.map((item, i) => (
            <Pill
              key={i}
              icon={item.icon}
              label={item.label}
              value={item.value}
            />
          ))}
        </motion.div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F5C200]/50 to-transparent" />
    </section>
  );
}