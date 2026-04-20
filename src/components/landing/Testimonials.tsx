import { LandingPageConfig } from "@/lib/landing-pages";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-5 w-5 ${i < rating ? "text-amber-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function VerifiedBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 ring-1 ring-green-200">
      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
      </svg>
      Verified Patient
    </span>
  );
}

function AvatarInitial({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  const colors = [
    "bg-blue-500",
    "bg-emerald-500",
    "bg-violet-500",
    "bg-amber-500",
    "bg-rose-500",
    "bg-cyan-500",
  ];
  const color = colors[name.length % colors.length];

  return (
    <div className={`flex h-12 w-12 items-center justify-center rounded-full ${color} text-sm font-bold text-white`}>
      {initials}
    </div>
  );
}

export function Testimonials({ config }: { config: LandingPageConfig }) {
  if (!config.testimonials?.length) return null;

  return (
    <section className="bg-gray-50 px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Real Stories From Real Patients
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Join thousands of patients who've transformed their healthcare experience
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {config.testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100 transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                {testimonial.rating && <StarRating rating={testimonial.rating} />}
                {testimonial.verified && <VerifiedBadge />}
              </div>

              <blockquote className="mt-5 text-gray-700 leading-relaxed">
                &ldquo;{testimonial.text}&rdquo;
              </blockquote>

              <div className="mt-6 flex items-center gap-4 border-t border-gray-100 pt-6">
                <AvatarInitial name={testimonial.name} />
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <div className="flex flex-wrap items-center gap-x-2 text-sm text-gray-500">
                    {testimonial.condition && <span>{testimonial.condition}</span>}
                    {testimonial.condition && testimonial.location && (
                      <span className="text-gray-300">&bull;</span>
                    )}
                    {testimonial.location && <span>{testimonial.location}</span>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
