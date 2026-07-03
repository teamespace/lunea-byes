"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PRODUCTS = [
  {
    category: "Face • Hydrating • Toner",
    name: "Cica & Mugwort Essence Toner",
    price: 38,
    originalPrice: 48,
    img: "/assets/products/product-1.png",
    imgHover: "/assets/products/product-2.png",
    badges: ["Best Seller"],
    rating: 4.8,
    reviews: 42,
  },
  {
    category: "Face • Brightening • Serum",
    name: "Brightening Facial Serum",
    price: 52,
    originalPrice: 64,
    img: "/assets/products/product-2.png",
    imgHover: "/assets/products/product-3.png",
    badges: ["Best Seller"],
    rating: 4.6,
    reviews: 28,
  },
  {
    category: "Face • Moisturizing • Cream",
    name: "Hyaluronic Moisturizer",
    price: 45,
    originalPrice: 56,
    img: "/assets/products/product-3.png",
    imgHover: "/assets/products/product-4.png",
    badges: [],
    rating: 4.5,
    reviews: 35,
  },
  {
    category: "Face • Purifying • Cleanser",
    name: "Tea Tree Cleanser",
    price: 32,
    originalPrice: 42,
    img: "/assets/products/product-4.png",
    imgHover: "/assets/products/product-5.png",
    badges: [],
    rating: 4.7,
    reviews: 19,
  },
  {
    category: "Body • Nourishing • Serum",
    name: "Sandalwood Dream Serum",
    price: 58,
    originalPrice: 72,
    img: "/assets/products/product-5.png",
    imgHover: "/assets/products/product-6.png",
    badges: ["Best Seller"],
    rating: 4.9,
    reviews: 56,
  },
  {
    category: "Body • Regenerating • Oil",
    name: "Rosehip Night Oil",
    price: 42,
    originalPrice: 52,
    img: "/assets/products/product-6.png",
    imgHover: "/assets/products/product-7.png",
    badges: [],
    rating: 4.4,
    reviews: 23,
  },
  {
    category: "Body • Exfoliating • Scrub",
    name: "Coffee Body Scrub",
    price: 35,
    originalPrice: 44,
    img: "/assets/products/product-7.png",
    imgHover: "/assets/products/product-8.png",
    badges: ["New"],
    rating: 4.3,
    reviews: 14,
  },
  {
    category: "Body • Firming • Balm",
    name: "Shea Butter Body Balm",
    price: 48,
    originalPrice: 60,
    img: "/assets/products/product-8.png",
    imgHover: "/assets/products/product-1.png",
    badges: [],
    rating: 4.7,
    reviews: 31,
  },
];

function formatUSD(n) {
  return "$" + Number(n).toLocaleString("en-US");
}

function Stars({ rating }) {
  const full = Math.floor(rating);
  const partial = rating - full;
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => {
        if (i < full) return "★";
        if (i === full && partial >= 0.25) return "★";
        return "☆";
      }).map((s, i) => (
        <span key={i} className={`text-[11px] ${i < full || (i === full && partial >= 0.25) ? "text-amber-400" : "text-gray-300"}`}>
          {s}
        </span>
      ))}
    </span>
  );
}

const Products = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Hide elements initially
    if (headerRef.current) gsap.set(headerRef.current, { opacity: 0, y: 50 });
    gsap.set(cardsRef.current, { opacity: 0, y: 60 });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 65%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.3,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 50%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div ref={headerRef} className="mb-10 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 bg-[#4a7c59]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#5a5a5a]">The Collection</span>
            </div>
            <h2 className="mt-4 text-4xl font-normal tracking-tight text-[#1b1b1b] md:text-5xl">
              Crafted for every layer of your routine
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              From first cleanse to final layer — each formula plays its part.
            </p>
          </div>
          <a
            href="#"
            className="text-sm font-normal text-[#4a7c59] underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            Shop All
          </a>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product, idx) => {
            const discount = Math.round(
              ((product.originalPrice - product.price) / product.originalPrice) * 100
            );

            return (
              <div
                key={product.name}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className="group"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Image */}
                <div className="relative overflow-hidden bg-gray-50">
                  <div className="aspect-square">
                    <img
                      src={product.img}
                      alt={product.name}
                      className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${hoveredIdx === idx ? "opacity-0" : "opacity-100"}`}
                    />
                    <img
                      src={product.imgHover}
                      alt={product.name}
                      className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${hoveredIdx === idx ? "opacity-100" : "opacity-0"}`}
                    />
                  </div>

                  {/* Badges */}
                  <div className="absolute left-2 top-2 flex flex-row flex-wrap gap-1">
                    {product.badges.map((badge) => (
                      <span
                        key={badge}
                        className="inline-block w-fit rounded bg-[#1b1b1b] px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-white shadow-sm"
                      >
                        {badge}
                      </span>
                    ))}
                    <span className="inline-block w-fit rounded bg-red-600 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-white shadow-sm">
                      -{discount}% OFF
                    </span>
                  </div>

                  {/* Quick View */}
                  <button
                    type="button"
                    className="absolute bottom-0 left-0 right-0 translate-y-full bg-[#1b1b1b]/80 py-2.5 text-center text-xs font-normal tracking-wider text-white uppercase backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0"
                  >
                    Quick View
                  </button>
                </div>

                {/* Info */}
                <div className="mt-3">
                  <p className="text-[11px] font-normal uppercase tracking-[0.08em] text-gray-500">
                    {product.category}
                  </p>

                  <h3 className="mt-1.5 text-base font-normal leading-snug text-[#1b1b1b]">
                    {product.name}
                  </h3>

                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="text-base font-normal text-[#1b1b1b]">
                      {formatUSD(product.price)}
                    </span>
                    <span className="text-xs text-gray-400 line-through">
                      {formatUSD(product.originalPrice)}
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center gap-1.5">
                    <Stars rating={product.rating} />
                    <span className="text-[11px] text-gray-400">
                      ({product.reviews})
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
