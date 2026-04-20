import { LandingPageConfig } from "@/lib/landing-pages";

export function HowItWorks({ config }: { config: LandingPageConfig }) {
  if (!config.howItWorks?.length) return null;

  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Get the care you need in three simple steps
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {config.howItWorks.map((item, i) => (
            <div key={i} className="relative text-center">
              <div
                className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-bold text-white"
                style={{ backgroundColor: config.brandColor || "#2563eb" }}
              >
                {item.step}
              </div>
              {i < config.howItWorks!.length - 1 && (
                <div className="absolute top-7 left-[calc(50%+2rem)] hidden h-px w-[calc(100%-4rem)] bg-gray-200 sm:block" />
              )}
              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-3 text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
