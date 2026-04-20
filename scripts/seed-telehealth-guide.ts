import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const config = {
  headline: "5 Reasons People Are Switching to Online Doctors",
  subheadline:
    "Millions of Americans are ditching the waiting room — and getting better care from home. Here's why.",
  ctaText: "See If You Qualify →",
  ctaUrl: "{{EVERFLOW_TRACKING_LINK}}",
  ctaColor: "#16a34a",
  brandColor: "#0f766e",
  backgroundColor: "#ffffff",
  complianceText:
    "ADVERTISEMENT — This is a sponsored article. Results may vary. This content is for informational purposes only and does not constitute medical advice. Consult a licensed healthcare provider before making any medical decisions.",
  advertorial: {
    publisherName: "Health & Wellness Today",
    publishDate: "April 20, 2026",
    articleBody: [
      {
        type: "paragraph" as const,
        content:
          "If you've ever sat in a crowded doctor's office for two hours just to get a 10-minute consultation, you're not alone. A recent survey found that 76% of patients say they'd prefer a virtual visit over an in-person one for non-emergency care. And the numbers are only growing.",
      },
      {
        type: "subheading" as const,
        content: "1. No More Waiting Rooms",
      },
      {
        type: "paragraph" as const,
        content:
          "The average American spends 18 minutes waiting past their appointment time — and that doesn't count the drive, parking, or time filling out paperwork. With telehealth, you connect with a licensed provider from your couch, car, or office. Consultations typically start within minutes.",
      },
      {
        type: "subheading" as const,
        content: "2. Access to Specialists Without the Referral Runaround",
      },
      {
        type: "paragraph" as const,
        content:
          "Need a dermatologist? A weight management specialist? A mental health provider? Traditional healthcare often means weeks of waiting for referrals. Online platforms connect you directly with licensed specialists — often the same day.",
      },
      {
        type: "callout" as const,
        content:
          '"I was able to see a licensed provider within 15 minutes of signing up. The prescription was at my pharmacy within the hour." — Sarah M., Jacksonville, FL',
      },
      {
        type: "subheading" as const,
        content: "3. Transparent, Affordable Pricing",
      },
      {
        type: "paragraph" as const,
        content:
          "The average in-office visit costs $250+ without insurance. Many telehealth platforms offer consultations for a fraction of that — with no hidden fees, no surprise bills, and no insurance required. You know exactly what you're paying before you start.",
      },
      {
        type: "subheading" as const,
        content: "4. Prescriptions Delivered to Your Door",
      },
      {
        type: "paragraph" as const,
        content:
          "If your provider determines that medication is right for you, many telehealth services include pharmacy delivery. No extra trip, no waiting in line. Your treatment arrives at your doorstep — discreetly packaged.",
      },
      {
        type: "subheading" as const,
        content: "5. It's Not Just a Trend — It's the New Standard",
      },
      {
        type: "paragraph" as const,
        content:
          "The telehealth industry has grown over 300% since 2020. Major health systems, insurance providers, and employers are all investing in virtual care. This isn't a fad — it's a fundamental shift in how healthcare is delivered.",
      },
      {
        type: "callout" as const,
        content:
          "Ready to see what all the buzz is about? Thousands of people are switching to online doctor visits every day. It takes less than 5 minutes to get started.",
      },
    ],
    inlineCta: {
      text: "Check Your Eligibility Now →",
      url: "{{EVERFLOW_TRACKING_LINK}}",
    },
  },
  adPixels: {
    taboolaAccountId: "TABOOLA_ACCOUNT_ID_PENDING",
  },
};

async function seed() {
  const { data: existing } = await supabase
    .from("landing_pages")
    .select("id")
    .eq("slug", "telehealth-guide")
    .single();

  if (existing) {
    const { data, error } = await supabase
      .from("landing_pages")
      .update({
        title: "5 Reasons People Are Switching to Online Doctors",
        template: "advertorial",
        config,
        status: "active",
        updated_at: new Date().toISOString(),
      })
      .eq("slug", "telehealth-guide")
      .select()
      .single();

    if (error) {
      console.error("Update failed:", error);
      process.exit(1);
    }
    console.log("Updated existing landing page:", data.id);
    return;
  }

  const { data, error } = await supabase
    .from("landing_pages")
    .insert({
      slug: "telehealth-guide",
      title: "5 Reasons People Are Switching to Online Doctors",
      template: "advertorial",
      config,
      status: "active",
    })
    .select()
    .single();

  if (error) {
    console.error("Insert failed:", error);
    process.exit(1);
  }
  console.log("Created landing page:", data.id);
  console.log("Accessible at: /lp/telehealth-guide");
}

seed();
