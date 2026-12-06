import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqEntry } from '../hooks/usePageSeo';

interface SeoFaqSectionProps {
  kicker: string;
  heading: string;
  faqs: FaqEntry[];
  surface?: 'dark' | 'paper';
}

export function SeoFaqSection({
  kicker,
  heading,
  faqs,
  surface = 'dark',
}: SeoFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isPaper = surface === 'paper';

  return (
    <section
      className={
        isPaper
          ? 'bg-[#F4F7FC] text-[#071033] py-16 lg:py-20 border-b border-[#DCE4F2] halftone-paper'
          : 'bg-[#060E2B] text-white py-16 lg:py-20 border-b border-[#182963]'
      }
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p
            className={`text-xs font-mono font-semibold mb-2 ${
              isPaper ? 'text-[#E55A00]' : 'text-[#2BD4FF]'
            }`}
          >
            {kicker}
          </p>
          <h2
            className={`font-display text-2xl sm:text-3xl font-extrabold ${
              isPaper ? 'text-[#071033]' : 'text-white'
            }`}
          >
            {heading}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={
                  isPaper
                    ? 'rounded-xl border border-[#0B1642]/20 bg-white overflow-hidden'
                    : 'rounded-xl border border-[#1E3275] bg-[#09153D] overflow-hidden'
                }
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span
                    className={`font-display text-base sm:text-lg font-bold ${
                      isPaper ? 'text-[#071033]' : 'text-white'
                    }`}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#FF6B00]' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    className={`px-5 pb-5 text-sm sm:text-base leading-relaxed ${
                      isPaper ? 'text-slate-600' : 'text-slate-300'
                    }`}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
