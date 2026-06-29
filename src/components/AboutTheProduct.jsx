"use client";

import React from "react";

const HIGHLIGHTS = [
  {
    title: "Clean Formulas",
    desc: "Every formula is free from parabens, sulfates, synthetic fragrances, and artificial dyes.",
  },
  {
    title: "Clinically Tested",
    desc: "Dermatologist-evaluated to ensure safety, efficacy, and compatibility for all skin types.",
  },
  {
    title: "Sustainable Sourcing",
    desc: "Ingredients are responsibly harvested from trusted growers and cooperatives worldwide.",
  },
  {
    title: "Cruelty-Free",
    desc: "Never tested on animals. Certified cruelty-free and vegan-friendly across our range.",
  },
];

const AboutTheProduct = () => {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f7f7f5]">
            <img
              src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1000&h=1250&fit=crop"
              alt="Abstract Beauty product"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <p className="text-[11px] font-normal uppercase tracking-[0.14em] text-[#5a5a5a]">
              About the Product
            </p>

            <h2
              className="mt-4 text-4xl font-normal leading-[1.05] tracking-[-0.02em] text-[#1b1b1b] md:text-5xl"
             
            >
              Skincare rooted in nature, refined by science.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#5a5a5a]">
              Abstract Beauty was born from a simple belief: that effective skincare should be
              honest, intentional, and kind to both your skin and the planet. We combine
              time-honored botanicals with modern cosmetic science to create products that deliver
              visible results without compromise.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#5a5a5a]">
              Each bottle is formulated in small batches, using carefully sourced active ingredients
              that work in harmony with your skin barrier. From our hydrating serums to our
              restorative night oils, every product is designed to become a quiet ritual in your
              daily routine.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <div key={item.title}>
                  <h3 className="text-base font-normal text-[#1b1b1b]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5a5a5a]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTheProduct;
