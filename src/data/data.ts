export type Service = {
  id: string;
  title: string;
  description: string;
  iconName: string;
  benefits: string[];
};

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    description: 'Modern, professional, lightning-fast websites engineered specifically for medical clinics and fitness brands.',
    iconName: 'Code',
    benefits: [
      'Built with modern React & Tailwind CSS',
      'Core Web Vitals scores optimized (95%+)',
      'Mobile-first responsive architecture',
      'Built-in local SEO schema markup',
    ],
  },
  {
    id: 'web-redesign',
    title: 'Website Redesign',
    description: 'Convert outdated, sluggish websites into premium, high-converting digital storefronts that patients & members love.',
    iconName: 'Layers',
    benefits: [
      'Analyze traffic leakages',
      'Modern typography & fresh color schemes',
      'Intuitive user journey layouts',
      'Conversion rate optimization (CRO)',
    ],
  },
  {
    id: 'booking-setup',
    title: 'Booking System Integration',
    description: 'Smooth, automated online appointment & consultation scheduling systems that run autonomously 24/7.',
    iconName: 'CalendarRange',
    benefits: [
      'No-show reduction with SMS/email reminders',
      'Synchronizes with Google, Outlook & Apple calendars',
      'Custom triage questions for patients',
      'Staff and room scheduling workflows',
    ],
  },
  {
    id: 'landing-pages',
    title: 'Landing Pages & Lead Gen',
    description: 'Conversion-optimized landing pages designed to maximize the ROI of Google Ads and Facebook/Instagram ads.',
    iconName: 'Target',
    benefits: [
      'Single psychological flow targeting bookings',
      'Fast loader (under 1 second loading times)',
      'High-trust testimonials & trust badges',
      'Direct WhatsApp & Call triggers',
    ],
  },
  {
    id: 'speed-opt',
    title: 'Speed Optimization',
    description: 'Optimize existing slow-loading sites to prevent patient loss, improve Google SEO rankings, and lift conversions.',
    iconName: 'Zap',
    benefits: [
      'Image optimization & modern formats (WebP)',
      'Javascript heavy bundle cleanup',
      'Caching & global CDN routing solutions',
      'Improved search ranking and PPC cost reduction',
    ],
  },
];