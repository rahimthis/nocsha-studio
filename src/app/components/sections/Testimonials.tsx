"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  review: string;
  service: string;
  rating: number;
  avatar: string;
  accentColor: string;
};

const testimonials: Testimonial[] = [
  {
    id: "1", name: "Sarah Mitchell", role: "Practice Owner", company: "PhysioCore Clinic",
    review: "Our online bookings tripled within 60 days of launching the new site. Patients constantly tell us the website made them feel reassured before they even walked in the door. The ROI has been incredible.",
    service: "Healthcare Website", rating: 5, avatar: "SM", accentColor: "#3B82F6",
  },
  {
    id: "2", name: "James Hartley", role: "Gym Director", company: "IronHouse Fitness",
    review: "We sold £12,000 in memberships in the first month — all online, no phone calls. The class timetable integration alone saved my front desk team hours every week. This is exactly what we needed.",
    service: "Fitness & Gym Website", rating: 5, avatar: "JH", accentColor: "#F97316",
  },
  {
    id: "3", name: "Dr. Priya Sharma", role: "Principal Dentist", company: "BrightSmile Dental",
    review: "The new patient journey page is genius. First-timers now arrive calm and prepared instead of anxious. Our reception team noticed the difference immediately — fewer nervous calls, more confident patients.",
    service: "Dental Clinic Website", rating: 5, avatar: "PS", accentColor: "#06B6D4",
  },
  {
    id: "4", name: "Marcus Webb", role: "Online Coach", company: "Coach Elevate",
    review: "I enrolled 18 clients in my first 30 days with zero ad spend. My Instagram following was there — I just needed a place to send them that actually converted. Nocsha built exactly that.",
    service: "Coaching Website", rating: 5, avatar: "MW", accentColor: "#8B5CF6",
  },
  {
    id: "5", name: "Isabelle Laurent", role: "Spa Director", company: "Serenity Wellness",
    review: "Our website finally matches the luxury experience we offer in the spa. The gift voucher store alone brought in £8,000 in December. Clients say the website is as beautiful as our treatments.",
    service: "Wellness & Spa Website", rating: 5, avatar: "IL", accentColor: "#F59E0B",
  },
  {
    id: "6", name: "Tom Bridgwater", role: "Clinic Manager", company: "Peak Physiotherapy",
    review: "What impressed me most was how well they understood our patients. The copy, the layout, the colours — everything was designed to reduce anxiety and build trust. Bookings are up 40% year on year.",
    service: "Healthcare Website", rating: 5, avatar: "TB", accentColor: "#10B981",
  },
  {
    id: "7", name: "Chloe Reynolds", role: "Personal Trainer", company: "Reynolds Fitness",
    review: "I was getting lost in Instagram DMs. Now I have a site that qualifies leads automatically, takes payments, and grows my email list while I sleep. Game-changing for a solo operator like me.",
    service: "Personal Brand Website", rating: 5, avatar: "CR", accentColor: "#EC4899",
  },
  {
    id: "8", name: "Dr. Ahmed Okafor", role: "Orthodontist", company: "Smile Studio",
    review: "The before and after gallery drives more enquiries than any other part of our marketing. Patients reference specific cases from the website during consultations. It's doing real sales work for us.",
    service: "Dental Clinic Website", rating: 5, avatar: "AO", accentColor: "#06B6D4",
  },
  {
    id: "9", name: "Nina Johansson", role: "Wellness Coach", company: "Restore & Thrive",
    review: "I went from a messy link-in-bio to a proper brand hub. The funnel they built converted 22% of visitors to email subscribers in the first month. My coaching programme sold out in two weeks.",
    service: "Wellness Coaching Website", rating: 5, avatar: "NJ", accentColor: "#8B5CF6",
  },
  {
    id: "10", name: "Ryan Callahan", role: "Co-Founder", company: "FlexBox Gym",
    review: "We needed a complete digital overhaul — branding, site, membership system. Nocsha handled everything seamlessly. We went live in 3 weeks and immediately started converting walk-ins online instead.",
    service: "Fitness & Gym Website", rating: 5, avatar: "RC", accentColor: "#F97316",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#FBBF24">
          <path d="M7 1l1.545 3.13 3.455.503-2.5 2.437.59 3.44L7 8.885l-3.09 1.625.59-3.44L2 4.633l3.455-.503z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial, direction }: { testimonial: Testimonial; direction: number }) {
  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0, scale: 0.97 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0, scale: 0.97 }),
  };

  return (
    <motion.div
      key={testimonial.id}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-hidden rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm md:p-12"
    >
      {/* Top accent line */}
      <div
        className="absolute inset-x-0 top-0 h-[3px] rounded-t-3xl"
        style={{
          background: `linear-gradient(90deg, transparent 5%, ${testimonial.accentColor} 50%, transparent 95%)`,
        }}
      />

      {/* Corner glow */}
      <div
        className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full opacity-[0.07] blur-[60px]"
        style={{ background: testimonial.accentColor }}
      />

      {/* Quote icon */}
      <div
        className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl"
        style={{ background: `${testimonial.accentColor}14`, color: testimonial.accentColor }}
      >
        <Quote size={22} />
      </div>

      {/* Review */}
      <blockquote className="mb-10 text-[1.25rem] font-medium leading-[1.75] text-zinc-800 md:text-[1.4rem] md:leading-[1.7]">
        &ldquo;{testimonial.review}&rdquo;
      </blockquote>

      {/* Bottom row */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold"
            style={{
              background: `${testimonial.accentColor}18`,
              border: `1.5px solid ${testimonial.accentColor}35`,
              color: testimonial.accentColor,
            }}
          >
            {testimonial.avatar}
          </div>
          <div>
            <p className="text-[0.9375rem] font-bold text-zinc-900">{testimonial.name}</p>
            <p className="text-sm text-zinc-400">{testimonial.role}, {testimonial.company}</p>
          </div>
        </div>

        <div className="hidden flex-col items-end gap-2 sm:flex">
          <Stars count={testimonial.rating} />
          <span
            className="rounded-full border px-3 py-0.5 text-[11px] font-semibold"
            style={{
              borderColor: `${testimonial.accentColor}30`,
              background: `${testimonial.accentColor}10`,
              color: testimonial.accentColor,
            }}
          >
            {testimonial.service}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = testimonials.length;

  const go = useCallback((dir: 1 | -1) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + total) % total);
  }, [total]);

  const goTo = useCallback((i: number) => {
    setDirection(i > index ? 1 : -1);
    setIndex(i);
  }, [index]);

  useEffect(() => {
    if (isPaused) return;
    intervalRef.current = setInterval(() => go(1), 4500);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [go, isPaused]);

  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const current = testimonials[index];

  return (
    <section
      ref={ref}
      id="testimonials"
      className="relative overflow-hidden bg-white py-28"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, #000000 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-3">

        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.45 }}
            className="mb-4 inline-flex items-center gap-2 bg-[#F5C200]/12 border border-[#F5C200]/30 px-4 py-1.5 rounded-full"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5C200] animate-pulse" />
            <span className="text-sm font-semibold text-[#131929]">
              Client Stories
            </span>
          </motion.div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl lg:text-6xl font-bold leading-[1.08] tracking-[-0.035em] text-[#131929]"
            >
              What our clients
              <br />
              <span className="text-[#F5C200]">actually say</span>
            </motion.h2>

            {/* Controls */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-3"
            >
              <span className="mr-2 text-sm tabular-nums text-[#131929]/40">
                <span className="font-semibold text-[#131929]">{String(index + 1).padStart(2, "0")}</span>
                {" / "}
                {String(total).padStart(2, "0")}
              </span>

              <button
                onClick={() => go(-1)}
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#131929]/15 bg-white text-[#131929]/50 shadow-sm transition-all duration-200 hover:border-[#F5C200]/60 hover:bg-[#F5C200]/8 hover:text-[#131929]"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} className="transition-transform duration-200 group-hover:-translate-x-0.5" />
              </button>

              <button
                onClick={() => go(1)}
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#131929]/15 bg-white text-[#131929]/50 shadow-sm transition-all duration-200 hover:border-[#F5C200]/60 hover:bg-[#F5C200]/8 hover:text-[#131929]"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </motion.div>
          </div>
        </div>
        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="relative mb-8"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <TestimonialCard key={current.id} testimonial={current} direction={direction} />
          </AnimatePresence>
        </motion.div>

        {/* Dot indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center justify-center gap-2"
        >
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => goTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className="relative h-1.5 overflow-hidden rounded-full transition-all duration-300"
              style={{
                width: i === index ? "28px" : "6px",
                background: i === index ? current.accentColor : "#d4d4d8",
              }}
            />
          ))}
        </motion.div>

        {/* Preview row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-8 hidden grid-cols-2 gap-4 md:grid"
        >
          {[-1, 1].map((offset) => {
            const preview = testimonials[(index + offset + total) % total];
            return (
              <button
                key={offset}
                onClick={() => go(offset as 1 | -1)}
                className="group flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-left shadow-sm transition-all duration-200 hover:border-zinc-300 hover:shadow"
              >
                <div
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold"
                  style={{
                    background: `${preview.accentColor}16`,
                    border: `1.5px solid ${preview.accentColor}30`,
                    color: preview.accentColor,
                  }}
                >
                  {preview.avatar}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-zinc-700 group-hover:text-zinc-900">
                    {preview.name}
                  </p>
                  <p className="truncate text-xs text-zinc-400">{preview.company}</p>
                </div>
                <div className="flex-shrink-0 text-zinc-300 group-hover:text-zinc-500">
                  {offset === -1 ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
                </div>
              </button>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}