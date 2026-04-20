import { LandingPageConfig } from "@/lib/landing-pages";

export function ComplianceFooter({ config }: { config: LandingPageConfig }) {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        {config.satisfactionGuarantee && (
          <div className="mb-8 flex items-start gap-3 rounded-xl bg-green-50 p-5 ring-1 ring-green-200">
            <svg className="mt-0.5 h-5 w-5 shrink-0 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <p className="text-sm font-medium text-green-800">
              {config.satisfactionGuarantee}
            </p>
          </div>
        )}

        {config.complianceText && (
          <p className="text-center text-xs leading-5 text-gray-400">
            {config.complianceText}
          </p>
        )}
        <p className="mt-6 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
