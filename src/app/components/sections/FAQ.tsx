"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/app/components/ui/Button";
import { faqs } from "@/data/data";


export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? -1 : i);
  };

  return (
    <section
      id="faq"
      className="relative bg-[#F8F9FB] py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #131929 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#F5C200] opacity-[0.05] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto ">
        <div className="grid lg:grid-cols-[1fr_1fr] ">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-28"
          >
            <div className="inline-flex items-center gap-2 bg-[#F5C200]/12 border border-[#F5C200]/30 px-4 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5C200] animate-pulse" />
              <span className="text-[13px] font-semibold text-[#131929]">
                Frequently Asked Questions
              </span>
            </div>

            <h2 className="text-[38px] md:text-[52px] font-bold text-[#131929] leading-[1.05] tracking-tight mb-5">
              Got questions?
              <br />
              <span className="text-[#F5C200]">We've got answers.</span>
            </h2>

            <p className="text-[16px] text-[#131929]/60 leading-relaxed mb-8 max-w-md">
              Everything you need to know before starting your project. No jargon,
              no hidden surprises, and no long-term commitments.
            </p>

            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#F5C200]" />
                <span className="text-[#131929]/70 font-medium">
                  Fast communication
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#F5C200]" />
                <span className="text-[#131929]/70 font-medium">
                  Clear project pricing
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#F5C200]" />
                <span className="text-[#131929]/70 font-medium">
                  Ongoing support available
                </span>
              </div>
            </div>

            <Button
              href="#contact"
              label="Book Strategy Call"
              variant="primary"
            />
          </motion.div>

          {/* RIGHT SIDE FAQS */}
          <div className="space-y-3">
            {faqs.slice(0, 5).map((faq, i) => {
              const isOpen = openIndex === i;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: i * 0.05,
                    duration: 0.4,
                  }}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden
              ${isOpen
                      ? "bg-white border-[#F5C200]/40 shadow-[0_8px_32px_rgba(19,25,41,0.08)]"
                      : "bg-white border-[#131929]/07 hover:border-[#131929]/15 hover:shadow-sm"
                    }`}
                >
                  <button
                    onClick={() => toggle(i)}
                    className="w-full flex items-center gap-5 px-6 py-5 text-left group"
                  >
                    <span
                      className={`text-[13px] font-black tabular-nums shrink-0 transition-colors duration-200 ${isOpen
                          ? "text-[#F5C200]"
                          : "text-[#131929]/20 group-hover:text-[#131929]/40"
                        }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`flex-1 text-[15px] font-semibold leading-snug transition-colors duration-200 ${isOpen
                          ? "text-[#131929]"
                          : "text-[#131929]/70 group-hover:text-[#131929]"
                        }`}
                    >
                      {faq.q}
                    </span>

                    <motion.span
                      animate={
                        isOpen
                          ? {
                            backgroundColor: "#131929",
                            borderColor: "#131929",
                          }
                          : {
                            backgroundColor: "rgba(255,255,255,0)",
                            borderColor: "rgba(19,25,41,0.15)",
                          }
                      }
                      transition={{ duration: 0.25 }}
                      className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center border relative overflow-hidden"
                    >
                      <motion.span
                        animate={{
                          backgroundColor: isOpen
                            ? "#F5C200"
                            : "rgba(19,25,41,0.45)",
                        }}
                        className="absolute w-3.5 h-[1.5px] rounded-full"
                      />

                      <motion.span
                        animate={{
                          scaleY: isOpen ? 0 : 1,
                          backgroundColor: isOpen
                            ? "#F5C200"
                            : "rgba(19,25,41,0.45)",
                        }}
                        transition={{
                          duration: 0.25,
                          ease: "easeInOut",
                        }}
                        className="absolute w-[1.5px] h-3.5 rounded-full"
                      />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: "easeInOut",
                        }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-[14px] text-[#131929]/55 leading-relaxed pl-[72px]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}