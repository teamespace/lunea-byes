"use client";

const FEATURES = [
  {
    icon: "🌿",
    name: "Natural Ingredients",
    desc: "Every product is crafted with pure botanical extracts and cold-pressed oils sourced from sustainable farms.",
  },
  {
    icon: "✨",
    name: "Dermatologist Tested",
    desc: "All formulations are rigorously tested by dermatologists to ensure safety and effectiveness for all skin types.",
  },
  {
    icon: "🔬",
    name: "Science-Backed",
    desc: "Our formulas are developed in partnership with cosmetic scientists using the latest skincare research.",
  },
  {
    icon: "🌍",
    name: "Sustainable Practices",
    desc: "Eco-friendly packaging, zero waste manufacturing, and carbon-neutral shipping across all products.",
  },
  {
    icon: "💧",
    name: "Deep Hydration",
    desc: "Advanced moisture-locking technology that penetrates deep into skin layers for lasting hydration.",
  },
  {
    icon: "🛡️",
    name: "Gentle on Skin",
    desc: "Free from harsh chemicals, synthetic fragrances, and artificial dyes. Safe for sensitive skin.",
  },
];

const Features = () => {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-center text-4xl font-normal tracking-tight text-[#1b1b1b] md:text-5xl">
          Why Choose Us
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[#5a5a5a]">
          Clean beauty powered by nature and validated by science
        </p>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.name}
              className="rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md md:p-8"
            >
              <span className="text-3xl">{feature.icon}</span>
              <h3 className="mt-4 text-lg font-normal text-[#1b1b1b]">
                {feature.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5a5a5a]">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
