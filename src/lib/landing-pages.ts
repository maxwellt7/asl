export interface LandingPageConfig {
  headline: string;
  subheadline: string;
  heroImage?: string;
  ctaText: string;
  ctaUrl: string;
  ctaColor?: string;
  ctaSubtext?: string;
  features?: Array<{
    title: string;
    description: string;
    icon?: string;
  }>;
  testimonials?: Array<{
    name: string;
    text: string;
    rating?: number;
    image?: string;
    location?: string;
    condition?: string;
    verified?: boolean;
  }>;
  faq?: Array<{ question: string; answer: string }>;
  complianceText?: string;
  brandColor?: string;
  backgroundColor?: string;
  advertorial?: AdvertorialConfig;
  quiz?: QuizConfig;
  adPixels?: AdPixelConfig;
  stats?: Array<{
    value: string;
    label: string;
  }>;
  trustBadges?: Array<{
    label: string;
    icon?: string;
  }>;
  doctorSection?: {
    headline: string;
    description: string;
    credentials?: string[];
  };
  urgencyText?: string;
  satisfactionGuarantee?: string;
  brandName?: string;
  brandLogoUrl?: string;
  disclaimers?: string[];
  legitScriptBadge?: {
    url: string;
    imageUrl: string;
    imageSrcset?: string;
    altText: string;
  };
  howItWorks?: Array<{
    step: string;
    title: string;
    description: string;
  }>;
  secondaryCta?: {
    text: string;
    subtext?: string;
  };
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
  headline: "See a Doctor From Home — Get Treatment in Under 24 Hours",
  subheadline:
    "Board-certified physicians available now. No insurance needed. Prescriptions sent to your pharmacy same-day.",
  ctaText: "Start My Free Assessment",
  ctaUrl: "#",
  ctaColor: "#2563eb",
  ctaSubtext: "Takes less than 5 minutes \u2022 100% confidential",
  brandColor: "#2563eb",
  backgroundColor: "#ffffff",
  urgencyText: "Limited availability \u2014 appointments filling fast today",
  satisfactionGuarantee:
    "100% satisfaction guaranteed. If you\u2019re not happy with your consultation, we\u2019ll refund your visit \u2014 no questions asked.",
  stats: [
    { value: "2M+", label: "Patients Treated" },
    { value: "4.9/5", label: "Patient Rating" },
    { value: "<15 min", label: "Avg. Wait Time" },
    { value: "50 States", label: "Licensed Nationwide" },
  ],
  trustBadges: [
    { label: "HIPAA Compliant", icon: "shield" },
    { label: "Board-Certified MDs", icon: "badge" },
    { label: "BBB A+ Rated", icon: "star" },
    { label: "256-bit Encryption", icon: "lock" },
  ],
  features: [
    {
      title: "Board-Certified Physicians",
      description:
        "Every provider on our platform is a licensed, board-certified physician with an average of 12+ years of clinical experience.",
      icon: "stethoscope",
    },
    {
      title: "Same-Day Prescriptions",
      description:
        "Approved treatments are sent directly to your local pharmacy. Most patients pick up their prescription the same day.",
      icon: "prescription",
    },
    {
      title: "No Insurance Required",
      description:
        "Flat-rate visits with no hidden fees. Pay less than a typical copay \u2014 no insurance paperwork, no surprise bills.",
      icon: "wallet",
    },
    {
      title: "Private & Secure",
      description:
        "Your health information is protected by HIPAA-compliant encryption. Consultations are 100% confidential.",
      icon: "lock",
    },
    {
      title: "Available 7 Days a Week",
      description:
        "Access care on your schedule \u2014 including evenings and weekends. No waiting rooms, no time off work.",
      icon: "calendar",
    },
    {
      title: "Ongoing Care & Follow-Ups",
      description:
        "Your physician monitors your progress and adjusts treatment as needed. Unlimited messaging between visits.",
      icon: "heart",
    },
  ],
  howItWorks: [
    {
      step: "1",
      title: "Complete Your Assessment",
      description:
        "Answer a few questions about your health and symptoms. It takes less than 5 minutes.",
    },
    {
      step: "2",
      title: "Meet Your Doctor",
      description:
        "A board-certified physician reviews your case and creates a personalized treatment plan.",
    },
    {
      step: "3",
      title: "Get Your Treatment",
      description:
        "Approved prescriptions are sent to your pharmacy. Most patients get treatment the same day.",
    },
  ],
  doctorSection: {
    headline: "You Deserve a Doctor Who Listens",
    description:
      "Our physicians take the time to understand your unique health needs. No rushed appointments, no judgment \u2014 just compassionate, evidence-based care delivered on your terms.",
    credentials: [
      "Average 12+ years clinical experience",
      "Licensed in all 50 states",
      "Specialized in telemedicine best practices",
      "Ongoing continuing education requirements",
    ],
  },
  testimonials: [
    {
      name: "Sarah Mitchell",
      text: "I\u2019d been putting off seeing a doctor for months because I couldn\u2019t get time off work. I did my consultation on my lunch break and had my prescription by 5pm. This is how healthcare should work.",
      rating: 5,
      location: "Austin, TX",
      condition: "Anxiety & Sleep Issues",
      verified: true,
    },
    {
      name: "James Rodriguez",
      text: "I was skeptical about telemedicine, but my doctor was incredibly thorough. She spent 20 minutes going over my symptoms and options. Better than most in-person visits I\u2019ve had.",
      rating: 5,
      location: "Miami, FL",
      condition: "High Blood Pressure",
      verified: true,
    },
    {
      name: "Emily Chen",
      text: "As a new mom, getting to a doctor\u2019s office is almost impossible. Being able to see a physician from my living room while my baby napped was a game-changer. The doctor was kind and really listened.",
      rating: 5,
      location: "Portland, OR",
      condition: "Postpartum Care",
      verified: true,
    },
    {
      name: "Michael Thompson",
      text: "No insurance, no problem. The visit cost less than what I used to pay in copays. Got my medication the same day. I\u2019ve already recommended this to everyone in my family.",
      rating: 5,
      location: "Nashville, TN",
      condition: "Skin Condition",
      verified: true,
    },
  ],
  faq: [
    {
      question: "How quickly can I see a doctor?",
      answer:
        "Most patients are connected with a board-certified physician within 15 minutes. Our average consultation wait time is under 10 minutes, and we\u2019re available 7 days a week including evenings.",
    },
    {
      question: "Do I need insurance to use this service?",
      answer:
        "No insurance is required. We offer transparent, flat-rate pricing that\u2019s typically less than a standard copay. There are no hidden fees, no surprise bills, and no insurance paperwork.",
    },
    {
      question: "Are the doctors real, licensed physicians?",
      answer:
        "Yes \u2014 every provider on our platform is a board-certified physician (MD or DO) licensed to practice in your state. Our doctors average 12+ years of clinical experience.",
    },
    {
      question: "Can I get a prescription through telemedicine?",
      answer:
        "Yes. If your doctor determines a prescription is appropriate for your condition, it will be sent electronically to your preferred pharmacy. Most patients pick up their medication the same day.",
    },
    {
      question: "Is my personal health information secure?",
      answer:
        "Absolutely. We use 256-bit SSL encryption and are fully HIPAA compliant. Your health information is never shared without your explicit consent. All consultations are private and confidential.",
    },
    {
      question: "What conditions can be treated via telemedicine?",
      answer:
        "Our physicians treat a wide range of conditions including anxiety, depression, insomnia, high blood pressure, diabetes management, skin conditions, allergies, infections, and more. If your condition requires in-person care, your doctor will let you know.",
    },
  ],
  complianceText:
    "This is a paid advertisement for telemedicine services. Results may vary by individual. Telemedicine consultations are not a replacement for emergency medical care. If you are experiencing a medical emergency, call 911. All physicians are independently licensed healthcare providers. Prescription availability is subject to physician evaluation and state regulations. This site is not a pharmacy and does not dispense medications directly.",
  secondaryCta: {
    text: "Start My Free Assessment",
    subtext: "Join 2M+ patients who\u2019ve taken control of their health",
  },
  brandName: "Refills Health",
  brandLogoUrl:
    "https://cdn.prod.website-files.com/683079b098a24bdd710a41e6/683079b098a24bdd710a451f_Refills-White.svg",
  disclaimers: [
    "Compounded drug products are not approved or evaluated for safety, effectiveness, or quality by the FDA. Prescription required.",
    "Refills Health is not a medical services provider. We serve as a technology platform that connects users with independent, licensed clinicians.",
  ],
  legitScriptBadge: {
    url: "https://www.legitscript.com/certification/website-certification-status/",
    imageUrl:
      "https://cdn.prod.website-files.com/683079b098a24bdd710a41e6/683079b098a24bdd710a45a7_Legit-Script.png",
    imageSrcset:
      "https://cdn.prod.website-files.com/683079b098a24bdd710a41e6/683079b098a24bdd710a45a7_Legit-Script-p-500.png 500w",
    altText: "LegitScript certified online pharmacy",
  },
};
