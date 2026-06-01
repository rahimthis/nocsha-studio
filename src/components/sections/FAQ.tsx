"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/Button";

const faqs = [
  {
    q: "How long does it take to build a website?",
    a: "It depends on the project scope. A simple landing page with a contact form is delivered in 7 days. A full website with a booking system takes around 20 days. A premium multi-page website with advanced features is delivered in 5–7 weeks. Timeline starts once we receive your content and feedback.",
  },
  {
    q: "How much does a website cost?",
    a: "Every project is scoped individually — pricing depends on the number of pages, features, and integrations needed. We don't believe in one-size-fits-all pricing. Book a free audit call and we'll give you a clear, transparent quote within 24 hours.",
  },
  {
    q: "Do you build booking systems into the website?",
    a: "Yes — booking system integration is one of our core services. We set up online appointment scheduling that syncs with Google, Outlook, and Apple calendars, sends automated SMS and email reminders, and reduces no-shows significantly.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Absolutely. We specialise in turning outdated, slow-loading websites into modern, high-converting digital storefronts. We analyse your current site, identify what's costing you bookings, and rebuild it with a conversion-first approach.",
  },
  {
    q: "Will my website work perfectly on mobile phones?",
    a: "Every website we build is mobile-first by default. Over 75% of clinic and fitness searches happen on smartphones. We test across all major devices and screen sizes before going live to ensure a seamless experience for every visitor.",
  },
  {
    q: "Do you help with Google rankings (SEO)?",
    a: "Yes — every website includes on-page SEO setup: meta titles, descriptions, Schema.org clinical markup, sitemap submission to Google Search Console, and local SEO optimisation. This helps you rank in local Google Maps searches and attract more patients organically.",
  },
  {
    q: "What do you need from me to get started?",
    a: "To get started we need your logo, brand colours, any existing content (text and images), and your key business goals. Don't worry if you don't have everything — we can guide you through each step and help create what's missing.",
  },
  {
    q: "How quickly can I get a simple website launched?",
    a: "We offer three delivery tiers: a Landing Page with contact form in 7 days, a Full Website with booking system in 20 days, and a Premium Website with advanced features in 5–7 weeks. All timelines begin once content and feedback are received from your side.",
  },
  {
    q: "What happens after the website goes live?",
    a: "Every project includes 30 days of post-launch support — we fix any bugs, make small adjustments, and ensure everything is running smoothly. After that, we offer optional monthly maintenance packages for ongoing updates and technical support.",
  },
  {
    q: "Can I update the website myself after launch?",
    a: "Yes. We build with simplicity in mind and provide a handover session so you can make basic updates yourself. For more complex changes, we're always available. We also offer a maintenance plan if you'd prefer to leave updates to us entirely.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? -1 : i);
  };

  return (
    <section id="faq" className="relative bg-[#F8F9FB] py-24 lg:py-32 overflow-hidden">

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, #131929 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#F5C200] opacity-[0.05] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10">

        {/* ── Header ── */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#F5C200]/12 border border-[#F5C200]/30 px-4 py-1.5 rounded-full mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5C200] animate-pulse" />
            <span className="text-[13px] font-semibold text-[#131929]">
              Common Questions
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-[36px] md:text-[46px] font-bold text-[#131929] leading-[1.1] tracking-tight mb-4"
          >
            Everything you need
            <br />
            <span className="text-[#F5C200]">to know</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[16px] text-[#131929]/45 leading-relaxed"
          >
            Straight answers — no jargon, no fluff.
          </motion.p>
        </div>

        {/* ── FAQ list ── */}
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden
                  ${isOpen
                    ? "bg-white border-[#F5C200]/40 shadow-[0_8px_32px_rgba(19,25,41,0.08)]"
                    : "bg-white border-[#131929]/07 hover:border-[#131929]/15 hover:shadow-sm"
                  }`}
              >
                {/* Question row */}
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center gap-5 px-6 py-5 text-left group"
                >
                  {/* Serial number */}
                  <span className={`text-[13px] font-black tabular-nums shrink-0 transition-colors duration-200 ${isOpen ? "text-[#F5C200]" : "text-[#131929]/20 group-hover:text-[#131929]/40"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Question text */}
                  <span className={`flex-1 text-[15px] font-semibold leading-snug transition-colors duration-200 ${isOpen ? "text-[#131929]" : "text-[#131929]/70 group-hover:text-[#131929]"}`}>
                    {faq.q}
                  </span>

                  {/* Icon — animated + morphs into − */}
                  <motion.span
                    animate={isOpen
                      ? { backgroundColor: "#131929", borderColor: "#131929" }
                      : { backgroundColor: "rgba(255,255,255,0)", borderColor: "rgba(19,25,41,0.15)" }
                    }
                    transition={{ duration: 0.25 }}
                    className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center border relative overflow-hidden"
                  >
                    {/* Horizontal bar — always visible */}
                    <motion.span
                      animate={{ backgroundColor: isOpen ? "#F5C200" : "rgba(19,25,41,0.45)" }}
                      transition={{ duration: 0.25 }}
                      className="absolute w-3.5 h-[1.5px] rounded-full"
                    />
                    {/* Vertical bar — shrinks away when open */}
                    <motion.span
                      animate={{
                        scaleY: isOpen ? 0 : 1,
                        backgroundColor: isOpen ? "#F5C200" : "rgba(19,25,41,0.45)",
                      }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="absolute w-[1.5px] h-3.5 rounded-full"
                    />
                  </motion.span>
                </button>

                {/* Answer — animated */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 pt-0 text-[14px] text-[#131929]/55 leading-relaxed pl-[72px]">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 text-center"
        >
          <p className="text-[15px] text-[#131929]/45 mb-5">
            Still have questions? We reply within a few hours.
          </p>
          <Button
            href="#contact"
            label="Ask Us Anything"
            variant="primary"
          />
        </motion.div>

      </div>
    </section>
  );
}