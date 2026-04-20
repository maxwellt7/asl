import { LandingPageConfig } from "@/lib/landing-pages";

export function Advertorial({ config }: { config: LandingPageConfig }) {
  const adv = config.advertorial;
  if (!adv) return null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <header className="mb-8 border-b border-gray-200 pb-6">
        <p className="text-sm text-gray-500">
          {adv.publisherName} &middot; {adv.publishDate}
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
          {config.headline}
        </h1>
        <p className="mt-3 text-lg text-gray-600">{config.subheadline}</p>
      </header>

      <div className="prose prose-lg max-w-none">
        {adv.articleBody.map((block, i) => {
          switch (block.type) {
            case "subheading":
              return (
                <h2
                  key={i}
                  className="mt-8 text-2xl font-bold text-gray-900"
                >
                  {block.content}
                </h2>
              );
            case "callout":
              return (
                <blockquote
                  key={i}
                  className="my-6 border-l-4 py-2 pl-4 italic text-gray-700"
                  style={{ borderColor: config.brandColor || "#2563eb" }}
                >
                  {block.content}
                </blockquote>
              );
            case "image":
              return (
                <figure key={i} className="my-8">
                  <img
                    src={block.content}
                    alt=""
                    className="w-full rounded-lg"
                    loading="lazy"
                  />
                </figure>
              );
            default:
              return (
                <p key={i} className="mt-4 leading-7 text-gray-700">
                  {block.content}
                </p>
              );
          }
        })}

        {adv.inlineCta && (
          <div className="my-10 rounded-xl bg-gray-50 p-8 text-center">
            <a
              href={adv.inlineCta.url}
              className="inline-block rounded-lg px-8 py-4 text-lg font-semibold text-white shadow-lg transition-transform hover:scale-105"
              style={{ backgroundColor: config.ctaColor || "#2563eb" }}
            >
              {adv.inlineCta.text}
            </a>
          </div>
        )}
      </div>

      <footer className="mt-12 border-t border-gray-200 pt-6">
        <a
          href={config.ctaUrl}
          className="block w-full rounded-lg py-4 text-center text-lg font-semibold text-white transition-transform hover:scale-105"
          style={{ backgroundColor: config.ctaColor || "#2563eb" }}
        >
          {config.ctaText}
        </a>
      </footer>
    </article>
  );
}
