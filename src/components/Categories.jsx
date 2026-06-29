"use client";

import React, { useState, useCallback, useRef, useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  {
    name: "Face",
    desc: "Cleansers, serums, and moisturizers for a radiant complexion",
    img: "/assets/categories/face.png",
  },
  {
    name: "Body",
    desc: "Nourishing lotions, oils, and balms for head-to-toe care",
    img: "/assets/categories/body.png",
  },
  {
    name: "Hair",
    desc: "Gentle shampoos, conditioners, and treatments for every texture",
    img: "/assets/categories/hair.png",
  },
  {
    name: "Mother & Baby",
    desc: "Safe, gentle formulations for the whole family",
    img: "/assets/categories/mother-baby.png",
  },
  {
    name: "Lifestyle",
    desc: "Wellness essentials to complement your daily routine",
    img: "/assets/categories/lifestyle.png",
  },
  {
    name: "Gift",
    desc: "Curated sets and gift cards for every occasion",
    img: "/assets/categories/gift.png",
  },
];

const L = ITEMS.length;
const SLIDES = [...ITEMS, ...ITEMS, ...ITEMS];

const getStep = (container) => {
  if (!container) return 0;
  return container.offsetWidth * 0.3333 + 5.33;
};

const Categories = () => {
  const [current, setCurrent] = useState(L);
  const animRef = useRef(false);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const trackRef = useRef(null);
  const innerRef = useRef(null);
  const navRef = useRef(null);

  useLayoutEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;
    const step = getStep(trackRef.current);
    if (step) gsap.set(inner, { x: (1 - L) * step });
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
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
        [trackRef.current, navRef.current],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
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

  const slideTo = useCallback((target) => {
    const inner = innerRef.current;
    if (!inner) return;

    const step = getStep(trackRef.current);
    if (!step) return;

    gsap.killTweensOf(inner);
    setCurrent(target);

    gsap.to(inner, {
      x: (1 - target) * step,
      duration: 0.3,
      ease: "power2.out",
      onComplete: () => {
        if (target >= L * 2 || target < L) {
          const teleport = target >= L * 2 ? target - L : target + L;
          gsap.set(inner, { x: (1 - teleport) * step });
          setCurrent(teleport);
        }
        animRef.current = false;
      },
    });
  }, []);

  const next = useCallback(() => {
    slideTo(current + 1);
  }, [current, slideTo]);

  const prev = useCallback(() => {
    slideTo(current - 1);
  }, [current, slideTo]);

  const goTo = useCallback(
    (idx) => {
      slideTo(idx + L);
    },
    [slideTo]
  );

  const actual = ((current % L) + L) % L;

  return (
    <section ref={sectionRef} className="bg-white py-20 overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <div ref={headerRef} className="mb-14 flex flex-col items-center">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-[#4a7c59]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#5a5a5a]">Browse</span>
          </div>
          <h2 className="mt-4 text-center text-4xl font-normal tracking-tight text-[#1b1b1b] md:text-5xl">
            Find your skin's match
          </h2>
        </div>

        <div ref={trackRef} className="w-full overflow-visible py-10">
          <div
            ref={innerRef}
            className="flex items-start gap-4 will-change-transform"
          >
            {SLIDES.map((cat, idx) => {
              const isActive = idx === current;

              return (
                <div
                  key={idx}
                  className="flex flex-col items-center flex-shrink-0"
                  style={{ flex: "0 0 calc(33.33% - 10.67px)" }}
                >
                  <div
                    className={`flex flex-col items-center ${
                      isActive ? "scale-110 z-10" : "scale-85 z-0"
                    }`}
                  >
                    <div className="relative aspect-square w-56 overflow-hidden md:w-72">
                      <img src={cat.img} alt={cat.name} className="size-full object-cover" />
                      {isActive && <div className="absolute inset-0 ring-2 ring-[#4a7c59]" />}
                    </div>
                    <span
                      className={`mt-4 text-2xl font-normal tracking-tight md:text-3xl ${
                        isActive ? "text-[#1b1b1b]" : "text-[#5a5a5a]"
                      }`}

                    >
                      {cat.name}
                    </span>
                    {isActive && (
                      <span className="mt-1.5 max-w-48 text-center text-[11px] leading-relaxed text-[#5a5a5a]">
                        {cat.desc}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div ref={navRef} className="mt-10 flex items-center justify-center gap-4">
          <button onClick={prev} className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 transition-colors hover:bg-white">
            <svg className="h-4 w-4 text-[#1b1b1b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex items-center gap-3">
            {ITEMS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${idx === actual ? "w-8 bg-[#4a7c59]" : "w-2 bg-[#4a7c59]/30"}`}
              />
            ))}
          </div>

          <button onClick={next} className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 transition-colors hover:bg-white">
            <svg className="h-4 w-4 text-[#1b1b1b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Categories;
