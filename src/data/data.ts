export type Service = {
  id: string;
  title: string;
  description: string;
  iconName: string;
};

export const SERVICES: Service[] = [
  {
    id: "ui-ux",
    title: "UI/UX Design",
    description:
      "Beautiful, user-focused interfaces designed to improve engagement and deliver exceptional digital experiences.",
    iconName: "Palette",
  },
  {
    id: "web-design-dev",
    title: "Web Design & Development",
    description:
      "Custom responsive websites built with modern technologies for speed, performance, and scalability.",
    iconName: "Code",
  },
  {
    id: "website-redesign",
    title: "Website Redesign",
    description:
      "Transform outdated websites into modern, high-converting experiences with improved performance.",
    iconName: "RefreshCw",
  },
  {
    id: "webflow",
    title: "Webflow Development",
    description:
      "Professional Webflow websites with pixel-perfect design, CMS setup, and smooth animations.",
    iconName: "LayoutTemplate",
  },
  {
    id: "wix",
    title: "Wix Development",
    description:
      "Build and customize powerful Wix websites that are easy to manage and optimized for growth.",
    iconName: "MonitorSmartphone",
  },
  {
    id: "booking",
    title: "Booking Integration",
    description:
      "Integrate online booking systems, appointment scheduling, and automated customer workflows.",
    iconName: "CalendarRange",
  },
];

export const faqs = [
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
