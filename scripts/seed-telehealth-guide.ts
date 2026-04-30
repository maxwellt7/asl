import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const config = {
  ctaUrl:
    "https://www.refills.com/flat-pricing?_ef_transaction_id=&utm_source=everflow&utm_medium=affiliate&utm_campaign=17&referral-campaign=paul&referral-source=affiliate&oid=3&affid=17&source_id=thedocreport",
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
        title: "See a Doctor From Home — Get Treatment in Under 24 Hours",
        template: "default",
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
    console.log("Updated landing page to default template:", data.id);
    return;
  }

  const { data, error } = await supabase
    .from("landing_pages")
    .insert({
      slug: "telehealth-guide",
      title: "See a Doctor From Home — Get Treatment in Under 24 Hours",
      template: "default",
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
