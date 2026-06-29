"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Droplets, FlaskConical, Leaf, Heart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_IMAGES = [
  "/assets/about/marquee-1.png",
  "/assets/about/marquee-2.png",
  "/assets/about/marquee-3.png",
  "/assets/about/marquee-4.png",
  "/assets/about/marquee-5.png",
  "/assets/about/marquee-6.png",
  "/assets/about/marquee-7.png",
  "/assets/about/marquee-8.png",
  "/assets/about/marquee-9.png",
  "/assets/about/marquee-10.png",
];

const FEATURES = [
  {
    title: "Clean Ingredients",
    desc: "Every formula starts with plant-derived actives and avoids harsh chemicals your skin doesn't need.",
    icon: Droplets,
  },
  {
    title: "Clinically Tested",
    desc: "Each product is evaluated by dermatologists to ensure safety and visible results for all skin types.",
    icon: FlaskConical,
  },
  {
    title: "Sustainable Care",
    desc: "From recyclable packaging to responsibly sourced botanicals, we design with the planet in mind.",
    icon: Leaf,
  },
  {
    title: "Gentle & Kind",
    desc: "No synthetic fragrances, no dyes, no cruelty. Just formulas that respect sensitive skin.",
    icon: Heart,
  },
];

const AboutAnimation = () => {
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const linesRef = useRef([]);
  const featuresRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        linesRef.current,
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".about-feature",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f7f5f2] py-24 text-[#1b1b1b] md:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p
            ref={eyebrowRef}
            className="flex items-center justify-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5a5a5a]"
          >
            <span className="h-2 w-2 bg-[#4a7c59]" />
            About
          </p>
          <h2 className="mt-6 text-3xl font-medium leading-[1.15] tracking-[-0.02em] md:text-5xl">
            {[
              "We didn't set out to make skincare.",
              "We set out to make skincare that actually works.",
            ].map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <span
                  ref={(el) => {
                    linesRef.current[i] = el;
                  }}
                  className="block"
                >
                  {line}
                </span>
              </span>
            ))}
          </h2>
        </div>

        {/* Features */}
        <div
          ref={featuresRef}
          className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="about-feature flex flex-col items-center text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center">
                <feature.icon className="h-8 w-8 md:h-10 md:w-10" stroke="#4a7c59" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.14em]">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5a5a5a]">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Image marquee — CSS animation */}
      <div className="mt-20 w-full overflow-hidden" style={{ height: "7.5rem" }}>
        <div
          className="animate-marquee flex h-full items-center gap-3 will-change-transform"
          style={{ width: "max-content", minWidth: "max-content" }}
        >
          {[...MARQUEE_IMAGES, ...MARQUEE_IMAGES, ...MARQUEE_IMAGES].map((src, idx) => (
              <div
                key={idx}
                className="h-24 w-40 flex-shrink-0 overflow-hidden"
              >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutAnimation;
