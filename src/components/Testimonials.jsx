"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    quote:
      "My skin has never looked better. The Brightening Facial Serum evened out my complexion within two weeks and the glow is unreal.",
    name: "Sarah Chen",
    role: "Beauty Editor",
    avatar: "/assets/testimonials/prof-pic-1.png",
    company: "Foster & Reeves",
    logo: "/assets/testimonials/testi-1.png",
  },
  {
    quote:
      "The Cica & Mugwort Toner calmed my redness immediately. After a month my acne scars have faded significantly — finally something gentle that works.",
    name: "Maria Rodriguez",
    role: "Skincare Enthusiast",
    avatar: "/assets/testimonials/prof-pic-2.png",
    company: "Lumière Studio",
    logo: "/assets/testimonials/testi-2.png",
  },
  {
    quote:
      "Your Hyaluronic Moisturizer is the only thing that works during New York winters. My dry patches disappeared and my skin barrier has never been stronger.",
    name: "Emily Thompson",
    role: "Creative Director",
    avatar: "/assets/testimonials/prof-pic-3.png",
    company: "Maison Bloom",
    logo: "/assets/testimonials/testi-3.png",
  },
  {
    quote:
      "I love that every ingredient is thoughtfully sourced. The Tea Tree Cleanser is gentle yet effective — my sensitive skin has never been happier.",
    name: "Jessica Lim",
    role: "Wellness Coach",
    avatar: "/assets/testimonials/prof-pic-4.png",
    company: "Verdant Lane",
    logo: "/assets/testimonials/testi-4.png",
  },
  {
    quote:
      "The Sandalwood Dream Serum is pure luxury in a bottle. My skin feels velvety smooth every morning and the scent is absolutely divine.",
    name: "Amanda Kowalski",
    role: "Aesthetician",
    avatar: "/assets/testimonials/prof-pic-5.png",
    company: "Haven & Co",
    logo: "/assets/testimonials/testi-5.png",
  },
];

const ArrowLeft = ({ className }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
    />
  </svg>
);

const ArrowRight = ({ className }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
    />
  </svg>
);

const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef(null);
  const slideRef = useRef(null);

  const goTo = (idx) => {
    if (isAnimating || idx === activeIdx) return;
    setIsAnimating(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setActiveIdx(idx);
        setIsAnimating(false);
      },
    });

    tl.to(slideRef.current, {
      opacity: 0,
      y: 12,
      duration: 0.25,
      ease: "power2.in",
    });
  };

  useEffect(() => {
    if (!slideRef.current) return;
    gsap.fromTo(
      slideRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
    );
  }, [activeIdx]);

  const next = () => goTo((activeIdx + 1) % TESTIMONIALS.length);
  const prev = () =>
    goTo((activeIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIdx]);

  // Scroll entrance animation
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reforma-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.fromTo(
        ".reforma-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const t = TESTIMONIALS[activeIdx];

  return (
    <section
      ref={sectionRef}
      className="bg-[#f4f2ee] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Header */}
        <div className="reforma-header mb-10 md:mb-14">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-[#4a7c59]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#5a5a5a]">
              Testimonials
            </span>
          </div>
          <h2
            className="mt-4 text-4xl font-normal leading-[1.05] tracking-[-0.02em] text-[#1b1b1b] md:text-5xl"
           
          >
            Trusted by those who know
          </h2>
        </div>

        {/* Slider cards */}
        <div className="reforma-card grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Left: quote + author */}
          <div
            ref={slideRef}
            className="flex flex-col justify-between rounded-xl bg-[#e8e6e1] p-8 md:p-10"
            style={{ minHeight: "28rem" }}
          >
            <p
              className="text-2xl font-normal leading-[1.25] tracking-[-0.02em] text-[#1b1b1b] md:text-3xl"
              style={{ fontFamily: "var(--font-rumelaz)" }}
            >
              &ldquo;{t.quote}&rdquo;
            </p>

            <div className="mt-10 flex items-center gap-4">
              <img
                src={t.avatar}
                alt={t.name}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-[#1b1b1b]">{t.name}</p>
                <p className="text-sm text-[#5a5a5a]">{t.role}</p>
              </div>
            </div>
          </div>

          {/* Right: dark brand card + arrows */}
          <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-[#2a1a1f] p-8 md:p-10"
            style={{ minHeight: "28rem" }}
          >
            {t.logo ? (
              <img
                src={t.logo}
                alt={t.company}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <p
                className="text-center text-3xl font-normal italic tracking-[-0.02em] text-white md:text-4xl"
               
              >
                {t.company}
              </p>
            )}
          </div>
        </div>

        {/* Navigation arrows */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            disabled={isAnimating}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2a1a1f] text-white transition-colors hover:bg-[#2a1a1f]/80 disabled:opacity-50"
            aria-label="Previous testimonial"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            disabled={isAnimating}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2a1a1f] text-white transition-colors hover:bg-[#2a1a1f]/80 disabled:opacity-50"
            aria-label="Next testimonial"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile dots (hidden on md+) */}
        <div className="mt-8 flex justify-center gap-2 md:hidden">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goTo(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIdx ? "w-6 bg-[#2a1a1f]" : "w-2 bg-[#2a1a1f]/25"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
