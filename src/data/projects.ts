// src/data/projects.ts

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectResult {
  metric: string;
  label: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  tags: string[];
  coverImage: string;
  accentColor: string;
  accentClass: string;      // Tailwind text color
  accentBgClass: string;    // Tailwind bg color (subtle)
  accentBorderClass: string;// Tailwind border color
  year: string;
  problem: string;
  solution: string;
  features: ProjectFeature[];
  results: ProjectResult[];
  services: string[];
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "physio-clinic",
    title: "PhysioCore Clinic",
    tagline:
      "A calming, trust-first web presence for a physiotherapy practice that converts visitors into booked appointments.",
    category: "Healthcare & Wellness",
    tags: ["UI/UX Design", "SEO", "Full Stack Development", "Booking Integration"],
    coverImage: "https://res.cloudinary.com/dvpxgx5gr/image/upload/v1780148349/flex-care_fcr177.jpg",
    accentColor: "#3B82F6",
    accentClass: "text-blue-400",
    accentBgClass: "bg-blue-500/10",
    accentBorderClass: "border-blue-500/20",
    year: "2024",
    problem:
      "PhysioCore was relying on word-of-mouth alone. Their old site was outdated, hard to navigate on mobile, and offered no way to book online — costing them an estimated 30+ appointments per month.",
    solution:
      "We designed a calming, clinical-yet-warm website with a streamlined online booking flow, service pages optimised for local SEO, and trust signals (certifications, patient reviews) placed at every decision point.",
    features: [
      {
        title: "Online Booking System",
        description:
          "Real-time appointment scheduling integrated directly into the site, reducing phone-tag and no-shows.",
      },
      {
        title: "Service Detail Pages",
        description:
          "Dedicated pages for each treatment (sports injury, post-surgery rehab, chronic pain) with FAQ sections that rank on Google.",
      },
      {
        title: "Mobile-First Design",
        description:
          "Over 70% of patients search on mobile. Every interaction was designed thumb-first for frictionless booking.",
      },
      {
        title: "Local SEO Foundation",
        description:
          "Schema markup, Google Business integration, and optimised meta-data to dominate local search results.",
      },
    ],
    results: [
      { metric: "3×", label: "More online bookings in 60 days" },
      { metric: "#1", label: "Local Google ranking for key terms" },
      { metric: "68%", label: "Reduction in phone enquiries" },
      { metric: "4.9★", label: "Average review score displayed" },
    ],
    services: ["UI/UX Design", "Next.js Development", "Local SEO", "Booking Integration"],
    liveUrl: "#",
  },
  {
    id: "2",
    slug: "gym-website",
    title: "IronHouse Fitness & Gym",
    tagline:
      "High-energy digital experience for a modern gym that sells memberships, PT sessions, and class passes online.",
    category: "Fitness & Sport",
    tags: ["Branding", "Web Design", "E-commerce"],
    coverImage: "/images/projects/gym-website/cover.jpg",
    accentColor: "#F97316",
    accentClass: "text-orange-400",
    accentBgClass: "bg-orange-500/10",
    accentBorderClass: "border-orange-500/20",
    year: "2024",
    problem:
      "IronHouse had incredible facilities but a forgettable online presence. Potential members couldn't find class timetables, membership pricing was buried, and there was zero way to purchase online.",
    solution:
      "We built a bold, high-energy site with a full membership purchase flow, interactive class timetable, trainer profiles, and transformation gallery — turning the website into their best-performing sales channel.",
    features: [
      {
        title: "Membership Purchase Flow",
        description:
          "Choose plan → pay online → get instant access details. Zero friction, zero phone calls required.",
      },
      {
        title: "Live Class Timetable",
        description:
          "Filterable, bookable class schedule synced with their management software so it's always up to date.",
      },
      {
        title: "Trainer Profiles",
        description:
          "Each PT gets their own profile page with specialisms, availability, and a direct booking link.",
      },
      {
        title: "Transformation Gallery",
        description:
          "Social-proof before/after gallery with optional member submissions to keep content fresh.",
      },
    ],
    results: [
      { metric: "£12k", label: "Memberships sold in first month online" },
      { metric: "5×", label: "Increase in PT bookings" },
      { metric: "40%", label: "Drop in front-desk admin time" },
      { metric: "2.1s", label: "Average page load speed" },
    ],
    services: ["Brand Identity", "UI/UX Design", "Next.js + Stripe", "Timetable Integration"],
    liveUrl: "#",
  },
  {
    id: "3",
    slug: "dental-clinic",
    title: "BrightSmile Dental Clinic",
    tagline:
      "A professional, anxiety-reducing website that makes dental care feel approachable and bookings effortless.",
    category: "Healthcare & Dental",
    tags: ["UI/UX Design", "Web Development", "Copywriting"],
    coverImage: "/images/projects/dental-clinic/cover.jpg",
    accentColor: "#06B6D4",
    accentClass: "text-cyan-400",
    accentBgClass: "bg-cyan-500/10",
    accentBorderClass: "border-cyan-500/20",
    year: "2024",
    problem:
      "Dental anxiety is real — and BrightSmile's clinical, intimidating old site was making it worse. They needed a presence that felt warm and reassuring while still conveying expertise.",
    solution:
      "Soft visuals, friendly copy, transparent pricing, and a dead-simple appointment booking flow. We also added a 'New Patient' journey page to hand-hold first-timers from landing to booked.",
    features: [
      {
        title: "New Patient Journey",
        description:
          "A dedicated page walking nervous first-time patients through exactly what to expect, step by step.",
      },
      {
        title: "Transparent Pricing Pages",
        description:
          "Clear, upfront pricing for all treatments — building trust and reducing price-anxiety calls.",
      },
      {
        title: "Before & After Gallery",
        description:
          "Tasteful, consent-managed treatment results gallery that demonstrates expertise and drives enquiries.",
      },
      {
        title: "Emergency Appointment CTA",
        description:
          "Persistent 'Emergency Appointment' button across the site for urgent toothache cases.",
      },
    ],
    results: [
      { metric: "2.4×", label: "Increase in new patient bookings" },
      { metric: "55%", label: "Fewer 'how much does it cost?' calls" },
      { metric: "4.8★", label: "Post-launch Google rating" },
      { metric: "82%", label: "New patient page completion rate" },
    ],
    services: ["UX Strategy", "UI Design", "Web Development", "Brand Copywriting"],
    liveUrl: "#",
  },
  {
    id: "4",
    slug: "personal-trainer",
    title: "Coach Elevate — Online Coaching",
    tagline:
      "A personal brand website that positions an online coach as the go-to expert and fills their programme roster.",
    category: "Online Coaching",
    tags: ["Personal Brand", "Web Design", "Lead Generation"],
    coverImage: "/images/projects/personal-trainer/cover.jpg",
    accentColor: "#A78BFA",
    accentClass: "text-violet-400",
    accentBgClass: "bg-violet-500/10",
    accentBorderClass: "border-violet-500/20",
    year: "2025",
    problem:
      "The coach had a loyal Instagram following but no owned platform. DMs were chaotic, programme enquiries were getting lost, and there was no way to scale beyond 1:1 calls.",
    solution:
      "We built a personal brand hub — part sales page, part trust-builder, part lead machine — with a programme sales flow, free lead magnet funnel, and testimonial engine that does the selling 24/7.",
    features: [
      {
        title: "Programme Sales Pages",
        description:
          "High-converting landing pages for each coaching programme with embedded payment via Stripe.",
      },
      {
        title: "Lead Magnet Funnel",
        description:
          "Free PDF/video opt-in funnel that builds the email list while prospects warm up to the paid offer.",
      },
      {
        title: "Video Testimonial Wall",
        description:
          "Auto-rotating wall of video testimonials from past clients — the most powerful social proof available.",
      },
      {
        title: "Application Form Flow",
        description:
          "Qualification form so the coach only speaks to serious, right-fit prospects — saving 5+ hrs/week.",
      },
    ],
    results: [
      { metric: "18", label: "Clients enrolled in first 30 days" },
      { metric: "3×", label: "Email list growth in 90 days" },
      { metric: "£0", label: "Ad spend needed at launch" },
      { metric: "6 hrs", label: "Saved per week on manual DMs" },
    ],
    services: ["Personal Branding", "UI/UX Design", "Funnel Development", "Stripe Integration"],
    liveUrl: "#",
  },
  {
    id: "5",
    slug: "wellness-spa",
    title: "Serenity — Wellness & Spa",
    tagline:
      "A luxurious digital sanctuary for a premium spa that elevates brand perception and drives treatment bookings.",
    category: "Wellness & Beauty",
    tags: ["Luxury Design", "Web Development", "Booking System"],
    coverImage: "/images/projects/wellness-spa/cover.jpg",
    accentColor: "#F59E0B",
    accentClass: "text-amber-400",
    accentBgClass: "bg-amber-500/10",
    accentBorderClass: "border-amber-500/20",
    year: "2025",
    problem:
      "Serenity charged premium prices but their website looked budget. The disconnect was killing conversions — visitors couldn't reconcile the cheap digital experience with a £150+ treatment.",
    solution:
      "We created a website as luxurious as the spa itself — rich textures, slow purposeful animations, editorial photography layouts, and a seamless multi-treatment booking system that matches the in-spa experience.",
    features: [
      {
        title: "Editorial Photography Layout",
        description:
          "Full-bleed imagery with layered text creates a magazine-quality feel that justifies premium pricing.",
      },
      {
        title: "Treatment Menu & Booking",
        description:
          "Browse all treatments with detailed descriptions, durations, and direct online booking with therapist selection.",
      },
      {
        title: "Gift Voucher Store",
        description:
          "Fully integrated digital gift voucher sales — a top revenue stream with zero staff involvement.",
      },
      {
        title: "Membership Programme Page",
        description:
          "Dedicated page for their monthly membership with automatic recurring payment setup.",
      },
    ],
    results: [
      { metric: "80%", label: "Increase in advance bookings" },
      { metric: "£8k", label: "Gift vouchers sold in December" },
      { metric: "12", label: "New membership sign-ups in month one" },
      { metric: "4.97★", label: "Client satisfaction score" },
    ],
    services: ["Luxury UI Design", "Next.js Development", "Booking Integration", "Gift Voucher System"],
    liveUrl: "#",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}