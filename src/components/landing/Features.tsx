import { LandingPageConfig } from "@/lib/landing-pages";

export function Features({ config }: { config: LandingPageConfig }) {
  if (!config.features?.length) return null;

  return (
    <section className="bg-gray-50 px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
          Why Choose Us
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, i) => (
            <div
              key={i}
              className="rounded-xl bg-white p-8 shadow-sm ring-1 ring-gray-200 transition-shadow hover:shadow-md"
            >
              <h3
                className="text-xl font-semibold"
                style={{ color: config.brandColor || "#2563eb" }}
              >
                {feature.title}
              </h3>
              <p className="mt-3 text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
