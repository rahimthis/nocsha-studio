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
    title: "FlexCare – Clinic Booking & Management System",
    tagline:
      "A trust-first web platform for a physiotherapy practice that turned an outdated site into a 24/7 appointment engine.",
    category: "Healthcare & Wellness",
    tags: ["UI/UX Design", "Full Stack Development", "Booking Integration", "Local SEO"],
    coverImage: "https://res.cloudinary.com/dvpxgx5gr/image/upload/v1780148349/flex-care_fcr177.jpg",
    accentColor: "#3B82F6",
    accentClass: "text-blue-400",
    accentBgClass: "bg-blue-500/10",
    accentBorderClass: "border-blue-500/20",
    year: "2026",
    problem:
      "FlexCare had a loyal patient base but an invisible online presence. Their old site offered no way to book online, loaded poorly on mobile, and ranked nowhere on Google — meaning new patients went straight to competitors who were easier to find and easier to book.",
    solution:
      "We rebuilt FlexCare from the ground up with a calm, clinical aesthetic that communicates professionalism and care. We integrated a real-time booking system, built service pages optimised for local search, and placed patient trust signals — certifications, reviews, team profiles — at every decision point in the user journey.",
    features: [
      {
        title: "Real-Time Online Booking",
        description:
          "Patients can browse availability and confirm appointments in under 2 minutes — no phone calls, no waiting. Integrated directly into the site with automated email confirmations.",
      },
      {
        title: "Treatment-Specific Service Pages",
        description:
          "Dedicated pages for sports injury, post-surgery rehabilitation, and chronic pain — each with structured FAQs and keyword-optimised content that ranks on Google.",
      },
      {
        title: "Mobile-First Patient Journey",
        description:
          "Over 70% of patients search for healthcare on mobile. Every screen was designed thumb-first, ensuring a frictionless booking experience on any device.",
      },
      {
        title: "Local SEO Foundation",
        description:
          "Schema markup, Google Business integration, and meta-data optimisation to ensure FlexCare appears when patients search for physiotherapy in their area.",
      },
    ],
    results: [
      { metric: "3×", label: "More online bookings within 60 days" },
      { metric: "#1", label: "Local Google ranking for core search terms" },
      { metric: "68%", label: "Reduction in incoming phone enquiries" },
      { metric: "4.9★", label: "Patient review score showcased on-site" },
    ],
    services: ["UI/UX Design", "Next.js Development", "Booking System Integration", "Local SEO"],
    liveUrl: "https://flex-care.vercel.app/",
  },
  {
    id: "2",
    slug: "gym-website",
    title: "Fitora – Gym Landing Page & Membership System",
    tagline:
      "A bold, high-energy digital platform for a modern gym that sells memberships, PT sessions, and class passes — entirely online.",
    category: "Fitness & Sport",
    tags: ["Branding", "UI/UX Design", "Full Stack Development", "E-commerce"],
    coverImage: "https://res.cloudinary.com/dvpxgx5gr/image/upload/v1781708419/Macbook_Mockup_03_yllngf.png",
    accentColor: "#F97316",
    accentClass: "text-orange-400",
    accentBgClass: "bg-orange-500/10",
    accentBorderClass: "border-orange-500/20",
    year: "2024",
    problem:
      "Fitora had premium facilities and strong word-of-mouth — but their website was losing them business every day. Membership pricing was buried, the class timetable was nowhere to be found, and there was no way to sign up or pay online. Potential members were landing on the site and leaving without converting.",
    solution:
      "We designed a high-energy, conversion-focused website that matches the ambition of the brand. Members can now browse plans, purchase memberships, book PT sessions, and check the live class timetable — all without leaving the site. The result: their website became their highest-performing sales channel within weeks of launch.",
    features: [
      {
        title: "Online Membership Purchase Flow",
        description:
          "Browse plan, pay securely, receive instant access details. A fully self-serve membership journey that removes the need for front-desk involvement.",
      },
      {
        title: "Live & Filterable Class Timetable",
        description:
          "A bookable class schedule that syncs with Fitora's management software in real time — always accurate, always up to date.",
      },
      {
        title: "Personal Trainer Profiles",
        description:
          "Each PT gets a dedicated profile page showcasing their specialisms, availability, and a direct session booking link — driving PT revenue without extra admin.",
      },
      {
        title: "Transformation Gallery",
        description:
          "A social-proof gallery featuring member results, with optional submission flow to keep the content growing organically.",
      },
    ],
    results: [
      { metric: "£12k", label: "Memberships sold in the first month online" },
      { metric: "5×", label: "Increase in personal training bookings" },
      { metric: "40%", label: "Reduction in front-desk admin time" },
      { metric: "2.1s", label: "Average page load speed across devices" },
    ],
    services: ["Brand Identity", "UI/UX Design", "Next.js + Stripe Integration", "Timetable System"],
    liveUrl: "https://fitora-nu.vercel.app/",
  },
  {
    id: "3",
    slug: "dental-clinic",
    title: "BrightSmile – High-Converting Dental Clinic Website",
    tagline:
      "A clean, patient-focused website for a dental practice that builds confidence before a patient ever walks through the door.",
    category: "Healthcare & Dental",
    tags: ["UI/UX Design", "Landing Page Design", "Next.js Development", "Responsive Design"],
    coverImage: "https://res.cloudinary.com/dvpxgx5gr/image/upload/v1782041556/Image002_x08tku.png",
    accentColor: "#06B6D4",
    accentClass: "text-cyan-400",
    accentBgClass: "bg-cyan-500/10",
    accentBorderClass: "border-cyan-500/20",
    year: "2026",
    problem:
      "BrightSmile Dental had excellent practitioners and a growing reputation — but no website that reflected it. Patients researching dental care online were landing on a dated, generic page that gave them no reason to stay, no clear picture of the treatments available, and no obvious next step to book.",
    solution:
      "We designed a modern, light-filled dental website built around one goal: turning hesitant browsers into confident enquiries. Every section — from the hero to the treatment showcase to the contact form — was crafted to reduce patient anxiety, communicate expertise, and make taking the next step feel easy and natural.",
    features: [
      {
        title: "Confidence-Building Hero",
        description:
          "A welcoming first impression with clear, reassuring messaging, prominent calls-to-action, and imagery that makes patients feel safe and in good hands from the first second.",
      },
      {
        title: "Structured Treatment Showcase",
        description:
          "A clean, scannable service section that helps patients quickly understand what's available — from routine check-ups to cosmetic and restorative treatments.",
      },
      {
        title: "Trust Signal Architecture",
        description:
          "Certifications, patient testimonials, and team credentials are woven throughout the page to answer patient doubts before they arise.",
      },
      {
        title: "Conversion-Optimised Layout",
        description:
          "Strategic placement of contact sections and CTAs throughout the page ensures every visitor has a clear, low-friction path to booking an appointment.",
      },
    ],
    results: [
      { metric: "100%", label: "Fully responsive across all devices" },
      { metric: "90+", label: "Lighthouse performance score" },
      { metric: "4", label: "High-converting patient journey sections" },
      { metric: "<2s", label: "Page load time on mobile" },
    ],
    services: [
      "UI/UX Design",
      "Landing Page Design",
      "Next.js Development",
      "Responsive Development",
    ],
    liveUrl: "https://smailecraftdental.vercel.app/",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}