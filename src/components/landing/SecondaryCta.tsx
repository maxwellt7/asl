import { LandingPageConfig } from "@/lib/landing-pages";

export function SecondaryCta({ config }: { config: LandingPageConfig }) {
  if (!config.secondaryCta) return null;

  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to Take Control of Your Health?
        </h2>
        {config.secondaryCta.subtext && (
          <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
            {config.secondaryCta.subtext}
          </p>
        )}
        <div className="mt-8">
          <a
            href={config.ctaUrl}
            className="group inline-flex items-center gap-2 rounded-xl bg-white px-10 py-4 text-lg font-bold shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
            style={{ color: config.brandColor || "#2563eb" }}
          >
            {config.secondaryCta.text}
            <svg className="h-5 w-5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
