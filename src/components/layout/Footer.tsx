"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FiTwitter, FiInstagram, FiGithub, FiLinkedin } from "react-icons/fi";

// ─── Data ─────────────────────────────────────────────────────────────────

const links = {
  services: [
    { label: "Healthcare Websites", href: "#portfolio" },
    { label: "Fitness & Gym Sites", href: "#portfolio" },
    { label: "Online Coaching",     href: "#portfolio" },
    { label: "Wellness & Spa",      href: "#portfolio" },
    { label: "Dental Clinics",      href: "#portfolio" },
  ],
  company: [
    { label: "About",        href: "#about"        },
    { label: "Portfolio",    href: "#portfolio"    },
    { label: "Process",      href: "#process"      },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ",          href: "#faq"          },
  ],
  legal: [
    { label: "Privacy Policy",   href: "/privacy" },
    { label: "Terms of Service", href: "/terms"   },
  ],
};

const socials = [
  { icon: FiTwitter,   href: "#", label: "Twitter"   },
  { icon: FiLinkedin,  href: "#", label: "LinkedIn"  },
  { icon: FiInstagram, href: "#", label: "Instagram" },
  { icon: FiGithub,    href: "#", label: "GitHub"    },
];

const stats = [
  { value: "35+",   label: "Projects delivered"  },
  { value: "98%",   label: "Client satisfaction" },
  { value: "3 wks", label: "Average delivery"    },
];

// ─── Footer ───────────────────────────────────────────────────────────────

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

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
    initial:    { opacity: 0, y: 20 },
    animate:    visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    // cast ease to any to satisfy framer-motion typings for cubic bezier arrays
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as any },
  });

  return (
    <footer ref={ref} className="relative overflow-hidden bg-zinc-50">

      {/* Top border */}
      <div className="absolute inset-x-0 top-0 h-px bg-zinc-200" />

      {/* ── CTA Banner ───────────────────────────────────────── */}
      <div className="relative border-b border-zinc-200 bg-white">
        {/* Subtle glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.04] blur-[100px]" />

        <div className="mx-auto max-w-[1280px] px-6 py-20">
          <motion.div
            {...fade(0)}
            className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between"
          >
            <div className="max-w-lg">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                Ready to grow?
              </p>
              <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-zinc-900">
                Let&apos;s build something
                <br />
                <span className="text-zinc-400">that actually works.</span>
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-7 py-3.5 text-[0.9375rem] font-bold text-white transition-all duration-200 hover:bg-zinc-800"
              >
                Start a project
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href="mailto:hello@nocsha.studio"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-7 py-3.5 text-[0.9375rem] font-medium text-zinc-600 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:text-zinc-900"
              >
                <Mail size={15} />
                Say hello
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Main grid ────────────────────────────────────────── */}
      <div className="mx-auto max-w-[1280px] px-6 py-16">
        <div className="grid grid-cols-2 gap-12 md:grid-cols-[2fr_1fr_1fr] lg:grid-cols-[2.5fr_1fr_1fr_1.2fr]">

          {/* Brand */}
          <motion.div {...fade(0.05)} className="col-span-2 md:col-span-1">
            <div className="mb-6 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900">
                <span className="text-[13px] font-black text-white">N</span>
              </div>
              <span className="text-[1.0625rem] font-bold tracking-[-0.02em] text-zinc-900">
                nocsha<span className="text-zinc-400">.studio</span>
              </span>
            </div>

            <p className="mb-8 max-w-[280px] text-sm leading-relaxed text-zinc-500">
              We design and build websites for health, fitness, and wellness
              businesses that generate real bookings and real revenue.
            </p>

            <div className="mb-8 flex flex-col gap-3">
              <a
                href="mailto:hello@nocsha.studio"
                className="group inline-flex items-center gap-2.5 text-sm text-zinc-500 transition-colors hover:text-zinc-900"
              >
                <Mail size={14} className="text-zinc-400 transition-colors group-hover:text-zinc-600" />
                hello@nocsha.studio
              </a>
              <div className="inline-flex items-center gap-2.5 text-sm text-zinc-500">
                <MapPin size={14} className="text-zinc-400" />
                London, United Kingdom
              </div>
            </div>

            <div className="flex items-center gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div {...fade(0.1)}>
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400">
              Services
            </p>
            <ul className="flex flex-col gap-3">
              {links.services.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="text-sm text-zinc-500 transition-colors hover:text-zinc-900">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div {...fade(0.15)}>
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400">
              Company
            </p>
            <ul className="flex flex-col gap-3">
              {links.company.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="text-sm text-zinc-500 transition-colors hover:text-zinc-900">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Availability */}
          <motion.div {...fade(0.2)} className="col-span-2 md:col-span-1 lg:col-span-1">
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400">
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

            <p className="mb-8 text-sm leading-relaxed text-zinc-500">
              Available for projects starting in the next 2–4 weeks.
            </p>

            <div className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-5">
              {stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-0.5 lg:flex-row lg:items-baseline lg:gap-3">
                  <span className="text-[1.5rem] font-extrabold leading-none tracking-tight text-zinc-900 lg:text-[1.375rem]">
                    {value}
                  </span>
                  <span className="text-xs text-zinc-400">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────── */}
      <div className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row">
          <motion.p {...fade(0.25)} className="text-sm text-zinc-400">
            © {new Date().getFullYear()} Nocsha Studio. All rights reserved.
          </motion.p>

          <motion.div {...fade(0.3)} className="flex flex-wrap items-center justify-center gap-4 sm:justify-end">
            {links.legal.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm text-zinc-400 transition-colors hover:text-zinc-700"
              >
                {label}
              </a>
            ))}
            <span className="hidden text-zinc-200 sm:inline">·</span>
            <span className="text-sm text-zinc-300">Built with Next.js</span>
          </motion.div>
        </div>
      </div>

    </footer>
  );
}