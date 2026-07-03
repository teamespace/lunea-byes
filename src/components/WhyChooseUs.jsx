"use client";

import React, { useRef, useLayoutEffect, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Leaf, Sparkles, FlaskConical, Globe, Droplets, Shield } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    icon: Leaf,
    name: "Natural Ingredients",
    desc: "Pure botanical extracts and cold-pressed oils from sustainable farms.",
  },
  {
    icon: Sparkles,
    name: "Dermatologist Tested",
    desc: "Rigorously tested for safety and effectiveness on all skin types.",
  },
  {
    icon: FlaskConical,
    name: "Science-Backed",
    desc: "Developed with cosmetic scientists using the latest skincare research.",
  },
  {
    icon: Globe,
    name: "Sustainable Practices",
    desc: "Eco-friendly packaging and carbon-neutral shipping across all products.",
  },
  {
    icon: Droplets,
    name: "Deep Hydration",
    desc: "Advanced moisture-locking technology for lasting hydration.",
  },
  {
    icon: Shield,
    name: "Gentle on Skin",
    desc: "Free from harsh chemicals and safe for sensitive skin.",
  },
];

function getRandomRotate() {
  return Math.round(Math.random() * 20 - 10);
}

const Card = ({ data }) => {
  const cardRef = useRef(null);

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const rotate = getRandomRotate();
    const zIndex = Math.round(Math.random() * 40 + 5);
    const offsetX = Math.round(Math.random() * 40 - 20);
    const offsetY = Math.round(Math.random() * 30 - 15);

    card.style.zIndex = String(zIndex);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        { y: 300, x: offsetX, rotate: 0, opacity: 0 },
        {
          y: offsetY,
          x: 0,
          rotate: rotate,
          opacity: 1,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: card.parentElement,
            start: "top 55%",
            end: "top 25%",
            scrub: 1.5,
          },
        }
      );
    }, card);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={cardRef}
      className="aspect-square w-[28vw] max-md:w-[75vw] bg-[#faf6ef] p-6 will-change-transform md:p-8"
    >
      <span className="text-3xl md:text-4xl">
        <data.icon className="h-8 w-8 md:h-10 md:w-10" stroke="#4a7c59" strokeWidth={1.5} />
      </span>
      <h3 className="mt-4 text-lg font-normal text-[#1b1b1b] md:text-xl">
        {data.name}
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-[#5a5a5a] md:mt-3 md:text-sm">
        {data.desc}
      </p>
    </div>
  );
};

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const watermarkRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const watermark = watermarkRef.current;
    if (!section || !watermark) return;

    gsap.set(watermark, { opacity: 0, visibility: "hidden" });

    // Fade in header on scroll
    const headerEl = section.querySelector(".wcu-header");
    if (headerEl) {
      gsap.set(headerEl, { opacity: 0, y: 50 });
      ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        onEnter: () => gsap.to(headerEl, { opacity: 1, y: 0, duration: 1.3, ease: "power2.out" }),
        once: true,
      });
    }

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const p = self.progress;
        if (p < 0.1) {
          const op = p / 0.1;
          gsap.set(watermark, { opacity: op, visibility: op > 0 ? "visible" : "hidden" });
        } else if (p < 0.7) {
          gsap.set(watermark, { opacity: 1, visibility: "visible" });
        } else {
          const op = 1 - (p - 0.7) / 0.3;
          gsap.set(watermark, { opacity: Math.max(0, op), visibility: op > 0 ? "visible" : "hidden" });
        }
      },
    });

    // Handle if page loads mid-section
    const rect = section.getBoundingClientRect();
    if (rect.top <= 0 && rect.bottom > 0) {
      gsap.set(watermark, { opacity: 1, visibility: "visible" });
    } else if (rect.top < 0) {
      gsap.set(watermark, { opacity: 0, visibility: "hidden" });
    }

    return () => st.kill();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-white">
      {/* Background watermark */}
      <div
        ref={watermarkRef}
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center select-none"

      >
        <span className="text-[clamp(6rem,20vw,18rem)] font-normal leading-none tracking-[-0.03em] text-[#1b1b1b]/[0.06]">
          LUNEA
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-6 pt-20">
        <div className="wcu-header mb-4 flex flex-col items-center">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-[#4a7c59]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#5a5a5a]">Our Promise</span>
          </div>
          <h2 className="mt-4 text-center text-4xl font-normal tracking-tight text-[#1b1b1b] md:text-5xl">
            Formulated with intention
          </h2>
        </div>
      </div>

      <div className="relative z-10 flex w-full flex-col items-center gap-[8vh] py-[8vh]">
        {FEATURES.map((data) => (
          <div
            key={data.name}
            className="sticky top-0 flex h-screen w-full items-center justify-center"
          >
            <Card data={data} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
