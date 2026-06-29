"use client";

import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PRODUCTS = [
  {
    id: 1,
    name: "Quintessential Serum Trio",
    desc: "Three of our most sought-after serums come together: a pocket-sized primer to introduce your skin to the LUNEA routine.",
    price: 98,
    originalPrice: 125,
    category: "Face • Serum • Trio",
    badges: ["Best Seller"],
    rating: 4.9,
    reviews: 42,
    img: "/assets/spotlight/product-1.png",
  },
  {
    id: 2,
    name: "Brightening Essence Set",
    desc: "A brightening duo featuring Vitamin C serum and balancing toner for a luminous, even-toned complexion.",
    price: 72,
    originalPrice: 92,
    category: "Face • Brightening • Set",
    badges: ["Award Winner"],
    rating: 4.7,
    reviews: 28,
    img: "/assets/spotlight/product-2.png",
  },
  {
    id: 3,
    name: "Night Repair Ritual",
    desc: "An overnight ritual with rosehip oil and night cream to restore, nourish, and reveal softer skin by morning.",
    price: 85,
    originalPrice: 108,
    category: "Body • Night • Ritual",
    badges: ["New"],
    rating: 4.8,
    reviews: 35,
    img: "/assets/spotlight/product-3.png",
  },
];

function formatUSD(n) {
  return "$" + Number(n).toLocaleString("en-US");
}

function Stars({ rating }) {
  const full = Math.floor(rating);
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`text-[11px] ${i < full ? "text-amber-400" : "text-gray-300"}`}>
          {i < full ? "★" : "☆"}
        </span>
      ))}
    </span>
  );
}

const FeaturedProductSpotlight = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeProduct = PRODUCTS[activeIdx];
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const cardRef = useRef(null);

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PRODUCTS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Animate card on swap
  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(cardRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
  }, [activeIdx]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        rightRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          delay: 0.1,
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

  return (
    <section ref={sectionRef} className="grid min-h-screen grid-cols-1 bg-[#f6f5f0] lg:grid-cols-2">
      {/* Left: editorial image */}
      <div ref={leftRef} className="relative min-h-[60vh] lg:min-h-screen">
        <img
          src="/assets/spotlight/hero-bg.png"
          alt="Signature skincare"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute bottom-0 left-0 w-full p-6 text-white md:p-10 lg:p-12">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-[#4a7c59]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/80">Signature Collection</span>
          </div>
          <h2
            className="mt-3 text-3xl font-normal leading-[1.05] tracking-[-0.02em] md:text-4xl lg:text-5xl"

          >
            The travel set
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">
            Your skincare wardrobe in a carry-on. These three essentials keep your routine intact wherever you go.
          </p>
        </div>
      </div>

      {/* Right: product card */}
      <div ref={rightRef} className="flex flex-col items-center justify-center px-6 py-16 md:px-12 lg:px-16 lg:py-24">

        <div ref={cardRef} className="mt-8 w-full max-w-sm">
          <div className="relative overflow-hidden bg-[#f6f5f0]">
            <div className="aspect-square">
              <img
                key={activeProduct.id}
                src={activeProduct.img}
                alt={activeProduct.name}
                className="size-full object-cover"
              />
            </div>

            {/* Badges */}
            <div className="absolute left-2 top-2 flex flex-row flex-wrap gap-1">
              {activeProduct.badges.map((badge) => (
                <span key={badge} className="inline-block w-fit rounded bg-[#1b1b1b] px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-white shadow-sm">
                  {badge}
                </span>
              ))}
              <span className="inline-block w-fit rounded bg-red-600 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-white shadow-sm">
                -{Math.round(((activeProduct.originalPrice - activeProduct.price) / activeProduct.originalPrice) * 100)}% OFF
              </span>
            </div>
          </div>

          {/* Product info */}
          <div className="mt-4">
            <p className="text-[11px] font-normal uppercase tracking-[0.08em] text-gray-500">
              {activeProduct.category}
            </p>
            <h3 className="mt-1.5 text-base font-normal leading-snug text-[#1b1b1b]">
              {activeProduct.name}
            </h3>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-base font-normal text-[#1b1b1b]">
                {formatUSD(activeProduct.price)}
              </span>
              <span className="text-xs text-gray-400 line-through">
                {formatUSD(activeProduct.originalPrice)}
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-1.5">
              <Stars rating={activeProduct.rating} />
              <span className="text-[11px] text-gray-400">({activeProduct.reviews})</span>
            </div>
          </div>

          <button
            type="button"
            className="mt-6 w-full rounded-xl bg-[#1b1b1b] py-3.5 text-[11px] font-normal uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-90"
          >
            Add to cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProductSpotlight;
