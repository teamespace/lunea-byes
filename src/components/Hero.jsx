"use client";

import React, { useRef, useLayoutEffect, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const [scrolled, setScrolled] = useState(false);
  const sectionRef = useRef(null);
  const innerRef = useRef(null);
  const headingRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const inner = innerRef.current;
    if (!section || !inner) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { scale: 0.975, borderRadius: "16px" },
        {
          scale: 1,
          borderRadius: "0px",
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=40%",
            scrub: true,
          },
        }
      );

      const tl = gsap.timeline({ delay: 0.2 });
      tl.fromTo(
        headingRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.4, ease: "power1.out" }
      )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1.3, ease: "power2.out" },
          "-=0.6"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1.3, ease: "power2.out" },
          "-=0.5"
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[140vh] w-full bg-white">
      {/* Logo LUNEA — top-left at start, joins pill on scroll */}
      <span className={`fixed top-7 z-50 text-xl font-normal tracking-wide transition-all duration-500 ${
        scrolled
          ? "pointer-events-none opacity-0"
          : "text-white opacity-100"
      }`}
        style={{
          left: scrolled ? "50%" : "max(28px, calc((100vw - 1400px) / 2 + 28px))",
          transform: scrolled ? "translateX(calc(-50% - 310px))" : "none",
        }}
      >
        LUNEA
      </span>

      {/* Nav pill */}
      <div
        className="fixed top-7 z-50 flex items-center rounded-xl bg-white pl-4 pr-2 py-1.5 shadow-sm transition-[right,transform] duration-500 ease-out"
        style={{
          right: scrolled ? "50%" : "max(28px, calc((100vw - 1400px) / 2 + 28px))",
          transform: scrolled ? "translateX(50%)" : "none",
        }}
      >
        <span className={`whitespace-nowrap text-xl font-normal tracking-wide text-[#1b1b1b] transition-all duration-500 ${
          scrolled ? "w-auto opacity-100 mr-4" : "w-0 overflow-hidden opacity-0 mr-0"
        }`}>
          LUNEA
        </span>
        <div className={`flex items-center transition-all duration-500 ${
          scrolled ? "gap-4" : "gap-1"
        }`}>
          <nav className="flex items-center gap-1">
            {["Products", "About", "Cart"].map((item) => (
              <a key={item} href="#" className="px-4 py-2 text-[11px] font-normal uppercase tracking-[0.12em] text-[#1b1b1b] transition-opacity hover:opacity-60">
                {item}
              </a>
            ))}
          </nav>
          <a href="#" className="rounded-xl bg-[#4a7c59] px-5 py-2.5 text-[11px] font-normal uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-90">
            Shop Now
          </a>
        </div>
      </div>

      <div className="sticky top-0 flex h-screen w-full items-center justify-center">
        <div
          ref={innerRef}
          className="relative h-full w-full overflow-hidden will-change-transform"
          style={{ transform: "scale(0.975)", borderRadius: "16px" }}
        >
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/assets/hero/hero.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 bg-black/20" />

          {/* Hero Content */}
          <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-between px-4 pb-8 pt-32 sm:px-6 sm:pb-12 sm:pt-36">
            <div>
              <h1 ref={headingRef} className="max-w-[900px] text-[clamp(2.25rem,6vw,5.5rem)] font-normal leading-[.92] tracking-[-0.02em] text-white">
                Your skin deserves
                <br />
                more than promises.
              </h1>
            </div>

            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
              <p ref={subRef} className="max-w-[520px] text-base leading-[1.55] text-white/85 sm:text-lg">
                We unravel nature&apos;s complex biology with clean ingredients,
                advanced chemistry, and AI for skincare that truly works.
              </p>

              <a
                ref={ctaRef}
                href="#"
                className="group inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 text-[11px] font-normal uppercase tracking-[0.14em] text-[#1b1b1b] transition-opacity hover:opacity-90"
              >
                <span>Explore our collection</span>
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 text-[#1b1b1b]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
