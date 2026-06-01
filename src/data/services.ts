// src/data/services.ts



 export interface Service {
  id: string;
  number: string;
  title: string;
  tagline: string;
  shortDesc: string;
  body: string;
  deliverables: string[];
  idealFor: string;
  accentColor: string;
  accentBg: string;
  cardBg: string;
}

export const services: Service[] = [
  {
    id: "web-design-development",
    number: "01",
    title: "Web Design & Development",
    tagline: "A website that works as hard as you do.",
    shortDesc:
      "Custom-built websites designed to convert visitors into bookings — fast, beautiful, and built on Next.js.",
    body: "Your website is your best salesperson. We design and build custom websites from scratch — no templates, no shortcuts. Every page is architected around a single goal: turning visitors into paying clients. We use Next.js for blazing-fast performance, Tailwind CSS for pixel-perfect design, and Framer Motion for interactions that feel alive. The result is a website that loads in under 1.5 seconds, ranks on Google, and converts.",
    deliverables: [
      "Custom design in Figma",
      "Next.js + TypeScript development",
      "Mobile-first & fully responsive",
      "Booking/contact integration",
      "Basic on-page SEO",
      "PageSpeed score 90+",
    ],
    idealFor: "Health, fitness, and wellness businesses launching or replacing their main website.",
    accentColor: "#F5C200",
    accentBg: "#fffbe6",
    cardBg: "#131929",
  },
  {
    id: "redesign-development",
    number: "02",
    title: "Redesign & Development",
    tagline: "Fix what's costing you clients.",
    shortDesc:
      "Transform an outdated, underperforming website into a conversion machine — without starting from scratch.",
    body: "Most businesses don't need a new website — they need their existing website to stop losing them clients. We audit your current site, identify every friction point, and redesign only what's broken. That means faster delivery, lower cost, and zero disruption to your existing SEO. We keep your URLs, transfer your content, and relaunch with a site that finally matches the quality of your service.",
    deliverables: [
      "Full UX & conversion audit",
      "Redesign in Figma with sign-off",
      "Next.js rebuild on same domain",
      "SEO-safe URL migration",
      "Speed & performance overhaul",
      "30-day post-launch support",
    ],
    idealFor: "Established businesses with a dated site that isn't generating enough leads or bookings.",
    accentColor: "#F5C200",
    accentBg: "#f0f7e8",
    cardBg: "#0f1923",
  },
  {
    id: "webflow-design-development",
    number: "03",
    title: "Webflow Design & Development",
    tagline: "The power of custom code. The freedom of a CMS.",
    shortDesc:
      "Visually rich, editable Webflow sites — so your team can update content without touching code.",
    body: "Webflow sits in the perfect middle ground: the visual quality of a custom-coded site with a CMS your team can actually use. We design and build Webflow sites that look custom-built because they are — no Webflow templates, everything designed from a blank canvas. You get beautiful animations, a fully editable CMS, and the ability to make text and image updates in minutes without waiting for a developer.",
    deliverables: [
      "Custom Webflow design (no templates)",
      "CMS setup for blog, team, services",
      "Animations with Webflow Interactions",
      "Client hand-off + training session",
      "Editor guide documentation",
      "Hosting setup on Webflow or custom domain",
    ],
    idealFor: "Businesses who want design quality but need the flexibility to manage their own content.",
    accentColor: "#F5C200",
    accentBg: "#eef3ff",
    cardBg: "#131929",
  },
  {
    id: "wix-studio-design-development",
    number: "04",
    title: "Wix Studio Design & Development",
    tagline: "Professional results on a platform you already trust.",
    shortDesc:
      "Custom Wix Studio builds — for businesses who need professional design without the developer dependency.",
    body: "Wix Studio has evolved far beyond the drag-and-drop builder of years past. In the right hands, it produces genuinely professional results. We use Wix Studio's advanced layout engine, custom CSS, and Velo APIs to build sites with the visual quality of a fully custom build — while keeping you in the driver's seat for day-to-day updates. Perfect for businesses already invested in the Wix ecosystem.",
    deliverables: [
      "Custom Wix Studio design",
      "Velo API integrations where needed",
      "Wix Bookings or Wix Stores setup",
      "Mobile layout optimisation",
      "Editor hand-off + training",
      "30-day post-launch support",
    ],
    idealFor: "Businesses already on Wix, or those who want professional quality with maximum self-management.",
    accentColor: "#F5C200",
    accentBg: "#fff0f0",
    cardBg: "#1a1a2e",
  },
  {
    id: "booking-system-integration",
    number: "05",
    title: "Booking System Integration",
    tagline: "Stop losing bookings to friction.",
    shortDesc:
      "Seamlessly embed real-time booking into any existing website — so clients book 24/7 without calling you.",
    body: "The most common reason health and wellness businesses lose clients online isn't their design — it's their booking flow. A broken form, a slow page, or a redirect to a third-party portal kills trust at the critical moment. We integrate your existing booking software (Cliniko, Mindbody, Fresha, Calendly, Acuity, or custom-built) directly into your website. Real-time availability. Automated confirmations. Zero friction.",
    deliverables: [
      "Booking software API integration",
      "Custom UI that matches your website",
      "Automated SMS & email confirmations",
      "No-show reduction automations",
      "Multi-location support",
      "Works on any existing site",
    ],
    idealFor: "Clinics, gyms, studios, and coaches with a working website that loses clients at the booking step.",
    accentColor: "#F5C200",
    accentBg: "#e8f4f0",
    cardBg: "#0f1923",
  },
];