"use client";

import React, { useState } from "react";

const TESTIMONIALS = [
  {
    name: "Sarah Chen",
    location: "San Francisco, CA",
    text: "My skin has never looked better. The Brightening Facial Serum evened out my complexion within two weeks and the glow is unreal.",
    rating: 5,
  },
  {
    name: "Maria Rodriguez",
    location: "Austin, TX",
    text: "The Cica & Mugwort Toner calmed my redness immediately. I was skeptical at first, but after a month my acne scars have faded significantly.",
    rating: 5,
  },
  {
    name: "Emily Thompson",
    location: "New York, NY",
    text: "Your Hyaluronic Moisturizer is the only thing that works during New York winters. My dry patches disappeared and my skin barrier has never been stronger.",
    rating: 5,
  },
  {
    name: "Jessica Lim",
    location: "Seattle, WA",
    text: "I love that every ingredient is thoughtfully sourced. The Tea Tree Cleanser is gentle yet effective — my sensitive skin has never been happier.",
    rating: 5,
  },
  {
    name: "Amanda K.",
    location: "Boston, MA",
    text: "The Sandalwood Dream Serum is pure luxury in a bottle. My skin feels velvety smooth every morning and the scent is absolutely divine.",
    rating: 5,
  },
  {
    name: "Rachel Green",
    location: "Chicago, IL",
    text: "Rosehip Night Oil transformed my skin while I slept. Fine lines are visibly reduced and my complexion looks radiant and healthy.",
    rating: 5,
  },
  {
    name: "Sophia Martinez",
    location: "Miami, FL",
    text: "As someone with extremely sensitive skin, finding products that don't irritate is a challenge. Your brand is a blessing — gentle, effective, and truly natural.",
    rating: 5,
  },
  {
    name: "Olivia Park",
    location: "Denver, CO",
    text: "Knowing my beauty routine doesn't harm the planet makes every application feel even more meaningful. Love the eco-friendly packaging!",
    rating: 5,
  },
];

const TestimonialCarousel = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const t = TESTIMONIALS[activeIdx];

  const next = () => setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () =>
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="bg-[#faf8f5] py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <p className="text-center text-[11px] font-normal uppercase tracking-[0.14em] text-[#5a5a5a]">
          Testimonials
        </p>

        <h2
          className="mt-4 text-center text-4xl font-normal leading-[1.05] tracking-[-0.02em] text-[#1b1b1b] md:text-5xl"

        >
          Kind words from our community
        </h2>

        <div className="mt-16">
          <div className="relative mx-auto max-w-2xl text-center">
            <svg
              className="mx-auto mb-8 h-8 w-8 text-[#4a7c59]/30"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>

            <p className="text-lg leading-relaxed text-[#5a5a5a] md:text-xl">
              &ldquo;{t.text}&rdquo;
            </p>

            <div className="mt-8 flex items-center justify-center gap-1">
              {Array.from({ length: t.rating }).map((_, i) => (
                <span key={i} className="text-amber-400">★</span>
              ))}
            </div>

            <p className="mt-4 text-sm font-normal text-[#1b1b1b]">{t.name}</p>
            <p className="text-xs text-[#5a5a5a]">{t.location}</p>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={prev}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1b1b1b]/10 text-[#1b1b1b] transition-colors hover:bg-white"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIdx ? "w-6 bg-[#4a7c59]" : "w-2 bg-[#4a7c59]/30"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1b1b1b]/10 text-[#1b1b1b] transition-colors hover:bg-white"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
