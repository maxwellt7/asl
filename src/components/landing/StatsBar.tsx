import { LandingPageConfig } from "@/lib/landing-pages";

export function StatsBar({ config }: { config: LandingPageConfig }) {
  if (!config.stats?.length) return null;

  return (
    <section className="border-y border-gray-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {config.stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-medium text-gray-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
