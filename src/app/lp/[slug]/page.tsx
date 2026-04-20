import { Metadata } from "next";
import { supabaseAdmin } from "@/lib/supabase";
import { LandingPageConfig, DEFAULT_CONFIG } from "@/lib/landing-pages";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQ } from "@/components/landing/FAQ";
import { ComplianceFooter } from "@/components/landing/ComplianceFooter";
import { TrackingPixel } from "@/components/landing/TrackingPixel";
import { cookies } from "next/headers";

type Props = {
  params: Promise<{ slug: string }>;
};

async function getPageConfig(slug: string): Promise<LandingPageConfig | null> {
  const { data } = await supabaseAdmin
    .from("landing_pages")
    .select("config")
    .eq("slug", slug)
    .eq("status", "active")
    .single();

  if (!data) return null;
  return { ...DEFAULT_CONFIG, ...data.config } as LandingPageConfig;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const config = await getPageConfig(slug);
  return {
    title: config?.headline || "Health Solutions",
    description: config?.subheadline || "",
  };
}

export default async function LandingPage({ params }: Props) {
  const { slug } = await params;
  const config = await getPageConfig(slug);

  if (!config) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Page not found</p>
      </div>
    );
  }

  const cookieStore = await cookies();
  const clickId = cookieStore.get("_cid")?.value;

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: config.backgroundColor || "#ffffff" }}
    >
      <Hero config={config} />
      <Features config={config} />
      <Testimonials config={config} />
      <FAQ config={config} />
      <ComplianceFooter config={config} />
      <TrackingPixel clickId={clickId} pageSlug={slug} />
    </main>
  );
}
