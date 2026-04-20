"use client";

import { useState } from "react";
import { LandingPageConfig } from "@/lib/landing-pages";

export function QuizFunnel({ config }: { config: LandingPageConfig }) {
  const quiz = config.quiz;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [complete, setComplete] = useState(false);

  if (!quiz) return null;

  const total = quiz.questions.length;
  const current = quiz.questions[step];

  function handleAnswer(questionId: string, value: string) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (step < total - 1) {
      setStep(step + 1);
    } else {
      setComplete(true);
    }
  }

  if (complete) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-2xl bg-white p-10 shadow-lg ring-1 ring-gray-200">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {quiz.resultHeadline}
          </h2>
          <p className="mt-4 text-lg leading-7 text-gray-600">
            {quiz.resultBody}
          </p>
          <a
            href={config.ctaUrl}
            className="mt-8 inline-block rounded-lg px-8 py-4 text-lg font-semibold text-white shadow-lg transition-transform hover:scale-105"
            style={{ backgroundColor: config.ctaColor || "#2563eb" }}
          >
            {config.ctaText}
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          {config.headline}
        </h1>
        <p className="mt-3 text-lg text-gray-600">{config.subheadline}</p>
      </div>

      <div className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-200">
        <div className="mb-6 flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">
            Question {step + 1} of {total}
          </span>
          <div className="h-2 w-40 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${((step + 1) / total) * 100}%`,
                backgroundColor: config.brandColor || "#2563eb",
              }}
            />
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-900">
          {current.question}
        </h2>

        <div className="mt-6 space-y-3">
          {current.options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleAnswer(current.id, option.value)}
              className="w-full rounded-lg border-2 border-gray-200 px-6 py-4 text-left text-lg font-medium text-gray-700 transition-colors hover:border-blue-500 hover:bg-blue-50"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
