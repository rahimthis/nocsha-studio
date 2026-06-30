"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FaXTwitter, FaYoutube, FaSquareFacebook } from "react-icons/fa6";
import { FiInstagram, FiLinkedin, FiDribbble, } from "react-icons/fi";
import Button from "../ui/Button";

// ─── Data ─────────────────────────────────────────────────────────────────

const links = {
  services: [
    { label: "UI/UX Design", href: "#services", },
    { label: "Web Design & Development", href: "#services", },
    { label: "Website Redesign", href: "#services", },
    { label: "Webflow Development", href: "#services", },
    { label: "Wix Development", href: "#services", },
    { label: "Booking Integration", href: "#services", },
  ],

  company: [
    { label: "About", href: "#about" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Process", href: "#process" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const socials = [
  { icon: FiLinkedin, href: "https://www.linkedin.com/company/nocsha-studio", label: "LinkedIn" },
  { icon: FiInstagram, href: "https://www.instagram.com/nocshastudio", label: "Instagram" },
  { icon: FaXTwitter, href: "https://x.com/Nocshastudio", label: "Twitter" },
  { icon: FaYoutube, href: "https://www.youtube.com/@NocshaStudio", label: "YouTube" },
  { icon: FaSquareFacebook, href: "https://www.facebook.com/nocshastudio0", label: "Facebook" },
  { icon: FiDribbble, href: "https://dribbble.com/nocshaStudio", label: "Dribbble" },
];

const stats = [
  { value: "35+", label: "Projects delivered" },
  { value: "98%", label: "Client satisfaction" },
  { value: "3 wks", label: "Average delivery" },
];

// ─── Footer ───────────────────────────────────────────────────────────────

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  // email button section 

  const email = "nocsha0@gmail.com";

  const openEmail = () => {
    window.location.href = `mailto:${email}?subject=Project Inquiry`;

    setTimeout(() => {
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=Project%20Inquiry`,
        "_blank"
      );
    }, 500);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const fade = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as any },
  });




  return (
    <footer ref={ref} className="relative overflow-hidden bg-white">

      {/* Top border */}
      <div className="absolute inset-x-0 top-0 h-px bg-[#131929]/10" />

      {/* ── CTA Banner ───────────────────────────────────────── */}
      <div className="relative border-b border-[#131929]/10 bg-white">
        {/* Subtle gold glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5C200]/[0.06] blur-[100px]" />

        <div className="mx-auto max-w-7xl px-6 lg:px-3 py-20">
          <motion.div
            {...fade(0)}
            className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between"
          >
            <div className="max-w-lg">
              {/* Badge */}
              <div className="mb-4 inline-flex items-center gap-2 bg-[#F5C200]/12 border border-[#F5C200]/30 px-4 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F5C200] animate-pulse" />
                <span className="text-[13px] font-semibold text-[#131929]">
                  Ready to grow?
                </span>
              </div>

              <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#131929]">
                Let&apos;s build something
                <br />
                <span className="text-[#F5C200]">that actually works.</span>
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="#contact" label="Get Started" variant="primary" />
              <Button
                label="Say Hello"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=nocsha0@gmail.com&su=Project%20Inquiry"
                target="_blank"
                variant="outline"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Main grid ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 lg:px-3 py-16">
        <div className="grid grid-cols-2 gap-12 md:grid-cols-[2fr_1fr_1fr] lg:grid-cols-[2.5fr_1fr_1fr_1.2fr]">

          {/* Brand */}
          <motion.div {...fade(0.05)} className="col-span-2 md:col-span-1">
            <div className="mb-6 flex items-center gap-2.5">
              <Image
                src="/images/logo.png"
                alt="nocsha.studio"
                width={180}
                height={44}
              />
            </div>

            <p className="mb-8 max-w-[280px] text-sm leading-relaxed text-[#131929]/55">
              We design and build websites for health, fitness, and wellness
              businesses that generate bookings and revenue.
            </p>

            <div className="mb-8 flex flex-col gap-3">
              <a
                href="mailto:nocsha0@gmail.com"
                className="group inline-flex items-center gap-2.5 text-sm text-[#131929]/55 transition-colors hover:text-[#131929]"
              >
                <Mail size={14} className="text-[#131929]/35 transition-colors group-hover:text-[#F5C200]" />
                nocsha0@gmail.com
              </a>
              <div className="inline-flex items-center gap-2.5 text-sm text-[#131929]/55">
                <MapPin size={14} className="text-[#131929]/35" />
                Rajshashi, Bangladesh
              </div>
            </div>

            <div className="flex items-center gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#131929]/12 bg-white text-[#131929]/50 shadow-sm transition-all duration-200 hover:border-[#F5C200]/50 hover:bg-[#F5C200]/8 hover:text-[#131929]"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div {...fade(0.1)}>
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#131929]/40">
              Services
            </p>
            <ul className="flex flex-col gap-3">
              {links.services.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="text-sm text-[#131929]/55 transition-colors hover:text-[#131929]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div {...fade(0.15)}>
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#131929]/40">
              Company
            </p>
            <ul className="flex flex-col gap-3">
              {links.company.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="text-sm text-[#131929]/55 transition-colors hover:text-[#131929]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Availability */}
          <motion.div {...fade(0.2)} className="col-span-2 md:col-span-1 lg:col-span-1">
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#131929]/40">
              Availability
            </p>

            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2">
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold text-emerald-700">
                Taking new projects
              </span>
            </div>

            <p className="mb-8 text-sm leading-relaxed text-[#131929]/55">
              Available for projects starting in the next 2–4 weeks.
            </p>

            <div className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-5">
              {stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-0.5 lg:flex-row lg:items-baseline lg:gap-3">
                  <span className="text-[1.5rem] font-extrabold leading-none tracking-tight text-[#131929] lg:text-[1.375rem]">
                    {value}
                  </span>
                  <span className="text-xs text-[#131929]/40">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────── */}
      <div className="border-t border-[#131929]/10 bg-[#131929]/[0.02]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 lg:px-3 py-5 sm:flex-row">
          <motion.p {...fade(0.25)} className="text-sm text-[#131929]/40">
            © {new Date().getFullYear()} Nocsha Studio. All rights reserved.
          </motion.p>

          <motion.div {...fade(0.3)} className="flex flex-wrap items-center justify-center gap-4 sm:justify-end">
            {links.legal.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm text-[#131929]/40 transition-colors hover:text-[#131929]"
              >
                {label}
              </a>
            ))}
            <span className="hidden text-[#131929]/20 sm:inline">·</span>
            <span className="text-sm text-[#131929]/30">Built with Next.js</span>
          </motion.div>
        </div>
      </div>

    </footer>
  );
}