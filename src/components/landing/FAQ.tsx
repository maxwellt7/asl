"use client";

import { useState } from "react";
import { LandingPageConfig } from "@/lib/landing-pages";

function FAQItem({ question, answer, brandColor }: { question: string; answer: string; brandColor?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 py-6 text-left"
      >
        <span className="text-lg font-medium text-gray-900">{question}</span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
            open ? "text-white" : "bg-gray-100 text-gray-500"
          }`}
          style={open ? { backgroundColor: brandColor || "#2563eb" } : undefined}
        >
          <svg
            className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div
        className={`grid transition-all duration-200 ${
          open ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="leading-relaxed text-gray-600">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function FAQ({ config }: { config: LandingPageConfig }) {
  if (!config.faq?.length) return null;

  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Everything you need to know about our telemedicine service
          </p>
        </div>
        <div className="mt-12 rounded-2xl bg-gray-50 p-6 sm:p-8">
          {config.faq.map((item, i) => (
            <FAQItem
              key={i}
              question={item.question}
              answer={item.answer}
              brandColor={config.brandColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
