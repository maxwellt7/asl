import { LandingPageConfig } from "@/lib/landing-pages";

export function ComplianceFooter({ config }: { config: LandingPageConfig }) {
  return (
    <footer className="border-t border-gray-200 bg-gray-100 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl text-center">
        {config.complianceText && (
          <p className="text-xs leading-5 text-gray-500">
            {config.complianceText}
          </p>
        )}
        <p className="mt-4 text-xs text-gray-400">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
