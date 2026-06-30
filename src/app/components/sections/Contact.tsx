"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { CustomSelect } from "../ui/CustomSelect";
import { Toast } from "../ui/Toast";
import { useToast } from "@/app/hooks/useToast";

const services = [
  "UI/UX Design",
  "Web Design & Development",
  "Website Redesign",
  "Webflow Development",
  "Wix Development",
  "Booking Integration",
  "Not sure — Need guidance",
];


const budgets = [
  "€1,000 – €3,000",
  "€3,000 – €5,000",
  "€5,000 – €10,000",
  "€10,000+",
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
  const { toast, showToast, hideToast } = useToast();


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  // ── handleSubmit only, rest of file unchanged ──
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
        showToast(
          "success",
          "Thanks for reaching out! I'll get back to you within 24 hours."
        );
        setForm({ name: "", business: "", email: "", service: "", budget: "", message: "" });
      } else {
        showToast(
          "error",
          "Something went wrong. Please try again."
        );
      }
    } catch {
      showToast(
        "error",
        "Something went wrong. Please try again."
      );
    } finally {
      setStatus("idle");
    }
  };

  return (
    <>
      <Toast
        message={toast.message}
        type={toast.type}
        visible={toast.visible}
        onClose={hideToast}
      />
      <section id="contact" className="relative bg-white py-24 lg:py-32 overflow-hidden max-w-7xl mx-auto px-4 lg:px-3">

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, #131929 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#F5C200] opacity-[0.06] blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto ">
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
                  <span className="text-sm font-semibold text-[#131929]">Let's Work Together</span>
                </div>

                {/* Headline */}
                <h2 className="text-5xl lg:text-6xl font-bold text-[#131929] leading-[1.08] tracking-tight mb-5">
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
                    Founder & Full Stack Web Developer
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

              {/*            
            <a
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
              className="bg-white  p-8 shadow-[0_4px_24px_rgba(19,25,41,0.07)]"
            >
              {/* {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-16 text-center ">
                <div className="w-16 h-16 rounded-full bg-[#F5C200]/15 border border-[#F5C200]/30 flex items-center justify-center mb-5">
                  <CheckCircle className="w-7 h-7 text-[#F5C200]" />
                </div>
                <h3 className="text-[22px] font-bold text-[#131929] mb-2">Message sent!</h3>
                <p className="text-[14px] text-[#131929]/50 leading-relaxed max-w-xs">
                  Thank you — I'll review your enquiry and get back to you within 24 hours.
                </p>
              </div>
            ) : ( */}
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
                    className="w-full px-4 py-3   border-b-2 border-[#131929]/12 text-[#131929] text-[14px] placeholder:text-[#131929]/30 focus:outline-none focus:border-[#F5C200]  transition-all duration-200"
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
                      className="w-full px-4 py-3 border-b-2 border-[#131929]/12 text-[#131929] text-[14px] placeholder:text-[#131929]/30 focus:outline-none focus:border-[#F5C200]  transition-all duration-200"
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
                      className="w-full px-4 py-3 border-b-2 border-[#131929]/12 text-[#131929] text-[14px] placeholder:text-[#131929]/30 focus:outline-none focus:border-[#F5C200]  transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Service + Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-[#131929] mb-2">
                      Service Required <span className="text-[#F5C200]">*</span>
                    </label>
                    <CustomSelect
                      name="service"
                      value={form.service}
                      onChange={(name, val) =>
                        handleChange({ target: { name, value: val } } as any)
                      }
                      placeholder="Select a service"
                      options={services}
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[#131929] mb-2">
                      Project Budget <span className="text-[#F5C200]">*</span>
                    </label>
                    <CustomSelect
                      name="budget"
                      value={form.budget}
                      onChange={(name, val) =>
                        handleChange({ target: { name, value: val } } as any)
                      }
                      placeholder="Select a range"
                      options={budgets}
                    />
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
                    className="w-full px-4 py-3 border-b-2 border-[#131929]/12 text-[#131929] text-[14px] placeholder:text-[#131929]/30 focus:outline-none focus:border-[#F5C200]  transition-all duration-200 resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group relative w-full py-3.5 rounded-full bg-[#131929] text-white text-[15px] font-semibold overflow-hidden transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {/* Yellow overlay */}
                  <span className="absolute -inset-px bg-[#F5C200] -translate-x-full rounded-full transition-transform duration-300 ease-out group-hover:translate-x-0" />

                  {/* Content */}
                  <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-300 group-hover:text-[#131929]">
                    {status === "loading" ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        {/* Double arrow — same as Button component */}
                        <span className="relative inline-flex w-5 h-5 shrink-0 overflow-hidden" style={{ transform: "rotate(-45deg)" }}>
                          <svg
                            className="absolute inset-0 w-full h-full transition-all duration-300 group-hover:translate-x-4 group-hover:opacity-0"
                            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                          <svg
                            className="absolute inset-0 w-full h-full -translate-x-4 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </span>
                      </>
                    )}
                  </span>
                </button>
              </form>
              {/* )} */}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}