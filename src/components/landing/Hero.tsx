import { LandingPageConfig } from "@/lib/landing-pages";

export function Hero({ config }: { config: LandingPageConfig }) {
  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          {config.headline}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-600">
          {config.subheadline}
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <a
            href={config.ctaUrl}
            className="rounded-lg px-8 py-4 text-lg font-semibold text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ backgroundColor: config.ctaColor || "#2563eb" }}
          >
            {config.ctaText}
          </a>
        </div>
      </div>
    </section>
  );
}
