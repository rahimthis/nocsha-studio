"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle, Mail, MessageCircle } from "lucide-react";

const services = [
  "Website Development",
  "Website Redesign",
  "Booking System Integration",
  "Landing Page & Lead Gen",
  "Speed Optimisation",
  "Not sure — need advice",
];

const budgets = [
  "€500 – €1,000",
  "€1,000 – €2,500",
  "€2,500 – €5,000",
  "€5,000+",
  "Not sure yet",
];

// const trustPoints = [
//   "Free consultation — no commitment",
//   "Reply within 24 hours",
//   "Transparent pricing, no hidden fees",
// ];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    business: "",
    email: "",
    service: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", business: "", email: "", service: "", budget: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative bg-white py-24 lg:py-32 overflow-hidden">

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, #131929 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#F5C200] opacity-[0.06] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-start">

          {/* ── LEFT ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between h-full"
          >
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-[#F5C200]/12 border border-[#F5C200]/30 px-4 py-1.5 rounded-full mb-7 self-start">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F5C200] animate-pulse" />
                <span className="text-[13px] font-semibold text-[#131929]">Let's Work Together</span>
              </div>

              {/* Headline */}
              <h2 className="text-[38px] md:text-[50px] font-bold text-[#131929] leading-[1.08] tracking-tight mb-5">
                Have a project

                idea in mind?
                {" "}
                <span className="text-[#F5C200]">Let's get started.</span>
              </h2>

              <p className="text-sm text-[#131929]/50 leading-relaxed mb-10 max-w-xl">
                Fill out the form and I'll get back to you within 24 hours. We'll
                schedule a quick call, discuss your goals, and I'll send you a
                clear proposal.
              </p>

              {/* <div className="space-y-3 mb-12">
              {trustPoints.map((point, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#F5C200]/15 border border-[#F5C200]/30 flex items-center justify-center shrink-0">
                    <CheckCircle className="w-3 h-3 text-[#F5C200]" />
                  </div>
                  <span className="text-[14px] text-[#131929]/65 font-medium">{point}</span>
                </div>
              ))}
            </div> */}

            </div>

            {/* Founder card */}
            <div className="">
              <div className="w-50 h-50 bg-gray-200  overflow-hidden shrink-0">
                <Image
                  src="https://res.cloudinary.com/dvpxgx5gr/image/upload/v1780376187/main_image_nfeqxw.png"
                  alt="Abdur Rahim"
                  width={80}
                  height={80}
                  className="w-full h-full object-cover object-[center_20%] hover:scale-105 transition-transform duration-300"
                  unoptimized
                />
              </div>
              <div className="mt-4">
                <p className="text-xl font-bold text-[#131929]">Abdur Rahim</p>
                <p className="text-sm text-[#131929]/45 font-medium mt-0.5">
                  Co-Founder & Full Stack Web Developer
                </p>
                {/* <div className="flex items-center gap-3 mt-3">
                  <a
                    href="mailto:hello@nochsa.studio"
                    className="flex items-center gap-1.5 text-[12px] font-semibold text-[#131929]/50 hover:text-[#F5C200] transition-colors duration-200"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    hello@nocsha.studio
                  </a>
                </div> */}
              </div>
            </div>

            {/* WhatsApp direct */}
            {/* <a
              href="https://wa.me/+8801827251661?text=Hi%20Nocsha%20Studio!%20I%20have%20a%20project%20enquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 mt-5 text-[14px] font-semibold text-[#131929]/45 hover:text-[#131929] transition-colors duration-200"
            >
              <MessageCircle className="w-4 h-4 text-green-500" />
              Not into forms? Chat on WhatsApp directly
              <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
            </a> */}
          </motion.div>

          {/* ── RIGHT — Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white border border-[#131929]/08 rounded-3xl p-8 shadow-[0_4px_24px_rgba(19,25,41,0.07)]"
          >
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-[#F5C200]/15 border border-[#F5C200]/30 flex items-center justify-center mb-5">
                  <CheckCircle className="w-7 h-7 text-[#F5C200]" />
                </div>
                <h3 className="text-[22px] font-bold text-[#131929] mb-2">Message sent!</h3>
                <p className="text-[14px] text-[#131929]/50 leading-relaxed max-w-xs">
                  Thank you — I'll review your enquiry and get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Full Name */}
                <div>
                  <label className="block text-[13px] font-semibold text-[#131929] mb-2">
                    Full Name <span className="text-[#F5C200]">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Cooper"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#131929]/12 bg-[#F8F9FB] text-[#131929] text-[14px] placeholder:text-[#131929]/30 focus:outline-none focus:border-[#F5C200] focus:bg-white transition-all duration-200"
                  />
                </div>

                {/* Business + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-[#131929] mb-2">
                      Business Name
                    </label>
                    <input
                      type="text"
                      name="business"
                      value={form.business}
                      onChange={handleChange}
                      placeholder="Ex. PhysioPlus Clinic"
                      className="w-full px-4 py-3 rounded-xl border border-[#131929]/12 bg-[#F8F9FB] text-[#131929] text-[14px] placeholder:text-[#131929]/30 focus:outline-none focus:border-[#F5C200] focus:bg-white transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[#131929] mb-2">
                      Email <span className="text-[#F5C200]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-[#131929]/12 bg-[#F8F9FB] text-[#131929] text-[14px] placeholder:text-[#131929]/30 focus:outline-none focus:border-[#F5C200] focus:bg-white transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Service + Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-[#131929] mb-2">
                      Service Required <span className="text-[#F5C200]">*</span>
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-[#131929]/12 bg-[#F8F9FB] text-[#131929] text-[14px] focus:outline-none focus:border-[#F5C200] focus:bg-white transition-all duration-200 cursor-pointer appearance-none"
                    >
                      <option value="" disabled>Select a service</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[#131929] mb-2">
                      Project Budget <span className="text-[#F5C200]">*</span>
                    </label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-[#131929]/12 bg-[#F8F9FB] text-[#131929] text-[14px] focus:outline-none focus:border-[#F5C200] focus:bg-white transition-all duration-200 cursor-pointer appearance-none"
                    >
                      <option value="" disabled>Select a range</option>
                      {budgets.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[13px] font-semibold text-[#131929] mb-2">
                    Project Details <span className="text-[#F5C200]">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your business and what you need..."
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-[#131929]/12 bg-[#F8F9FB] text-[#131929] text-[14px] placeholder:text-[#131929]/30 focus:outline-none focus:border-[#F5C200] focus:bg-white transition-all duration-200 resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group relative w-full py-4 rounded-full bg-[#131929] text-white text-[15px] font-bold overflow-hidden transition-all duration-200 hover:scale-[1.01] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span className="absolute inset-0 bg-[#F5C200] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-[#131929]">
                    {status === "loading" ? "Sending..." : "Send Inquiry"}
                  </span>
                </button>

                {status === "error" && (
                  <p className="text-[13px] text-red-500 text-center font-medium">
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}

                <p className="text-center text-[12px] text-[#131929]/30 font-medium">
                  By submitting you agree to our{" "}
                  <a href="/privacy" className="underline hover:text-[#131929]/60 transition-colors">
                    Privacy Policy
                  </a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}