export interface LandingPageConfig {
  headline: string;
  subheadline: string;
  heroImage?: string;
  ctaText: string;
  ctaUrl: string;
  ctaColor?: string;
  features?: Array<{ title: string; description: string; icon?: string }>;
  testimonials?: Array<{
    name: string;
    text: string;
    rating?: number;
    image?: string;
  }>;
  faq?: Array<{ question: string; answer: string }>;
  complianceText?: string;
  brandColor?: string;
  backgroundColor?: string;
  advertorial?: AdvertorialConfig;
  quiz?: QuizConfig;
  adPixels?: AdPixelConfig;
}

export interface AdvertorialConfig {
  publisherName: string;
  publishDate: string;
  articleBody: Array<{
    type: "paragraph" | "subheading" | "callout" | "image";
    content: string;
  }>;
  inlineCta?: { text: string; url: string };
}

export interface QuizConfig {
  questions: Array<{
    id: string;
    question: string;
    options: Array<{ label: string; value: string }>;
  }>;
  resultHeadline: string;
  resultBody: string;
}

export interface AdPixelConfig {
  metaPixelId?: string;
  googleAdsId?: string;
  googleAnalyticsId?: string;
  taboolaAccountId?: string;
}

export interface LandingPage {
  id: string;
  slug: string;
  title: string;
  template: string;
  config: LandingPageConfig;
  status: string;
}

export const DEFAULT_CONFIG: LandingPageConfig = {
  headline: "Transform Your Health Today",
  subheadline: "Connect with licensed healthcare providers from the comfort of your home.",
  ctaText: "Get Started Now",
  ctaUrl: "#",
  ctaColor: "#2563eb",
  brandColor: "#2563eb",
  backgroundColor: "#ffffff",
  features: [
    {
      title: "Licensed Providers",
      description: "Board-certified healthcare professionals ready to help.",
    },
    {
      title: "Fast & Convenient",
      description: "Get treated from home — no waiting rooms, no commute.",
    },
    {
      title: "Affordable Care",
      description: "Transparent pricing with no hidden fees.",
    },
  ],
  testimonials: [
    {
      name: "Sarah M.",
      text: "The process was so easy. I had my consultation within minutes!",
      rating: 5,
    },
    {
      name: "James R.",
      text: "I was skeptical at first but the quality of care was excellent.",
      rating: 5,
    },
  ],
  faq: [
    {
      question: "How does telemedicine work?",
      answer: "You connect with a licensed provider via video or phone call from anywhere.",
    },
    {
      question: "Is this covered by insurance?",
      answer: "Many plans cover telemedicine visits. Check with your provider for details.",
    },
  ],
  complianceText:
    "This is a paid advertisement. Results may vary. Consult with a healthcare professional before making any medical decisions.",
};
