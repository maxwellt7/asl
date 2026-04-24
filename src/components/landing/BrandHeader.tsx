import { LandingPageConfig } from "@/lib/landing-pages";

export function BrandHeader({ config }: { config: LandingPageConfig }) {
  const brandName = config.brandName || "Refills Health";
  const logoUrl = config.brandLogoUrl;

  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <div className="flex items-center gap-3">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={brandName}
              className="h-8 w-auto sm:h-10"
              loading="eager"
            />
          ) : (
            <span className="text-xl font-bold text-white">{brandName}</span>
          )}
        </div>
        <a
          href={config.ctaUrl}
          className="rounded-lg bg-white px-4 py-2 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:shadow-lg sm:px-6 sm:text-base"
          style={{ color: config.brandColor || "#2563eb" }}
        >
          {config.ctaText}
        </a>
      </div>
    </header>
  );
}
