import { LandingPageConfig } from "@/lib/landing-pages";

function ShieldIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}

export function Hero({ config }: { config: LandingPageConfig }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:pb-32 lg:pt-20">
        {config.urgencyText && (
          <div className="mb-8 flex justify-center animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-medium text-amber-800 ring-1 ring-amber-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
              </span>
              {config.urgencyText}
            </div>
          </div>
        )}

        <div className="mx-auto max-w-3xl text-center animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl lg:leading-tight">
            {config.headline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600 sm:text-xl">
            {config.subheadline}
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-md text-center animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <a
            href={config.ctaUrl}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl px-8 py-4 text-lg font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto sm:px-12"
            style={{ backgroundColor: config.ctaColor || "#2563eb" }}
          >
            {config.ctaText}
            <svg className="h-5 w-5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          {config.ctaSubtext && (
            <p className="mt-3 text-sm text-gray-500">{config.ctaSubtext}</p>
          )}
        </div>

        {config.trustBadges && config.trustBadges.length > 0 && (
          <div className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            {config.trustBadges.map((badge, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-medium text-gray-600">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-700">
                  <ShieldIcon />
                </span>
                {badge.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
