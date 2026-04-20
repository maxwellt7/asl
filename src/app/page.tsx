export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <main className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          Affiliate Tracker
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Tracking &amp; Landing Page Infrastructure
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatusCard title="Tracking" endpoint="/api/track/click" />
          <StatusCard title="Postbacks" endpoint="/api/track/postback" />
          <StatusCard title="Pixel" endpoint="/api/track/pixel" />
          <StatusCard title="Health" endpoint="/api/health" />
        </div>
        <p className="mt-8 text-sm text-gray-400">v0.1.0</p>
      </main>
    </div>
  );
}

function StatusCard({
  title,
  endpoint,
}: {
  title: string;
  endpoint: string;
}) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h3 className="font-semibold text-gray-900">{title}</h3>
      <code className="mt-2 block text-xs text-gray-500">{endpoint}</code>
    </div>
  );
}
