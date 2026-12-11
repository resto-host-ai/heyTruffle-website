"use client";

import { useState } from "react";

import { HOME_FAQ } from "@/components/home/homeFaq";

/**
 * OperatorFaq — the questions operators ask before choosing an AI voice
 * agent. Copy lives in homeFaq.tsx, which also feeds the home page's FAQPage
 * JSON-LD. Each question is an H3 wrapping its toggle button; one open at a
 * time. Answers stay in the DOM while collapsed, so they are crawlable.
 */

export default function OperatorFaq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative w-full overflow-hidden bg-white px-5 pb-8 pt-20 font-body text-ink md:pb-[calc(40*var(--fx))] md:pt-[calc(112*var(--fx))] lg:px-[73px]">
      {/* Soft lilac / blue light at the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 -left-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(213,146,243,0.35),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-80 top-1/4 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(55,115,215,0.28),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1000px]">
        <h2 className="text-center font-serif text-[36px] font-normal! leading-[1.12] md:text-[calc(64*var(--fx))]">
          What Operators Ask Before Choosing
          <br className="hidden md:inline" />{" "}
          <span className="text-brand-orange">an AI Voice Agent for Restaurants</span>
        </h2>
        <p className="mt-4 text-center text-[16px] md:mt-[calc(32*var(--fx))] md:text-[calc(22*var(--fx))]">
          Commonly asked questions before we go live.
        </p>

        <ul className="mt-12 md:mt-[calc(70*var(--fx))]">
          {HOME_FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q}>
                <h3 className="m-0 font-normal!">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-7 text-left md:py-[calc(36*var(--fx))]"
                  >
                    <span className="font-serif text-[24px] leading-[1.2] md:text-[calc(36*var(--fx))]">
                      {item.q}
                    </span>
                    <span
                      aria-hidden
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-brand-orange shadow-[0_4px_14px_rgba(37,31,33,0.16)] md:h-[calc(56*var(--fx))] md:w-[calc(56*var(--fx))]"
                    >
                      {/* "+" closed, "−" open: the vertical stroke folds away */}
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path
                          d="M10 3v14"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          className={`origin-center transition-transform [transform-box:fill-box] duration-300 ${isOpen ? "scale-y-0" : ""}`}
                        />
                        <path d="M3 10h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </h3>

                {/* Answer — grid-rows trick animates height without measuring */}
                <div
                  id={`faq-answer-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[680px] pb-8 text-[16px] leading-[1.5] text-ink md:max-w-[calc(680*var(--fx))] md:pb-[calc(44*var(--fx))] md:text-[calc(20*var(--fx))]">
                      {item.a ?? item.text}
                    </p>
                  </div>
                </div>
                <div aria-hidden className="h-px bg-ink/25" />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
