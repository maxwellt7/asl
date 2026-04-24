import { Metadata } from "next";
import { supabaseAdmin } from "@/lib/supabase";
import { LandingPageConfig, DEFAULT_CONFIG } from "@/lib/landing-pages";
import { Hero } from "@/components/landing/Hero";
import { StatsBar } from "@/components/landing/StatsBar";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Features } from "@/components/landing/Features";
import { DoctorSection } from "@/components/landing/DoctorSection";
import { Testimonials } from "@/components/landing/Testimonials";
import { SecondaryCta } from "@/components/landing/SecondaryCta";
import { FAQ } from "@/components/landing/FAQ";
import { ComplianceFooter } from "@/components/landing/ComplianceFooter";
import { BrandHeader } from "@/components/landing/BrandHeader";
import { TrackingPixel } from "@/components/landing/TrackingPixel";
import { AdPixels } from "@/components/landing/AdPixels";
import { Advertorial } from "@/components/landing/Advertorial";
import { QuizFunnel } from "@/components/landing/QuizFunnel";
import { cookies } from "next/headers";

type Props = {
  params: Promise<{ slug: string }>;
};

interface PageData {
  config: LandingPageConfig;
  template: string;
}

async function getPageData(slug: string): Promise<PageData | null> {
  const { data } = await supabaseAdmin
    .from("landing_pages")
    .select("config, template")
    .eq("slug", slug)
    .eq("status", "active")
    .single();

  if (!data) return null;
  return {
    config: { ...DEFAULT_CONFIG, ...data.config } as LandingPageConfig,
    template: data.template || "default",
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageData(slug);
  return {
    title: page?.config.headline || "Health Solutions",
    description: page?.config.subheadline || "",
  };
}

function DirectResponseTemplate({ config }: { config: LandingPageConfig }) {
  return (
    <>
      <Hero config={config} />
      <StatsBar config={config} />
      <HowItWorks config={config} />
      <Features config={config} />
      <DoctorSection config={config} />
      <Testimonials config={config} />
      <SecondaryCta config={config} />
      <FAQ config={config} />
    </>
  );
}

function AdvertorialTemplate({ config }: { config: LandingPageConfig }) {
  return (
    <>
      <Advertorial config={config} />
      <Testimonials config={config} />
    </>
  );
}

function QuizTemplate({ config }: { config: LandingPageConfig }) {
  return (
    <>
      <QuizFunnel config={config} />
      <Testimonials config={config} />
    </>
  );
}

export default async function LandingPage({ params }: Props) {
  const { slug } = await params;
  const page = await getPageData(slug);

  if (!page) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Page not found</p>
      </div>
    );
  }

  const { config, template } = page;
  const cookieStore = await cookies();
  const clickId = cookieStore.get("_cid")?.value;

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: config.backgroundColor || "#ffffff" }}
    >
      <BrandHeader config={config} />
      {template === "advertorial" && <AdvertorialTemplate config={config} />}
      {template === "quiz" && <QuizTemplate config={config} />}
      {(template === "default" || (template !== "advertorial" && template !== "quiz")) && (
        <DirectResponseTemplate config={config} />
      )}
      <ComplianceFooter config={config} />
      <AdPixels pixels={config.adPixels} event="PageView" />
      <TrackingPixel clickId={clickId} pageSlug={slug} />
    </main>
  );
}
