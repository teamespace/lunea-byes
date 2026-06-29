"use client";

const USE_CASES = [
  {
    icon: "🩺",
    title: "Healthcare",
    description: "HIPAA-compliant infrastructure for medical imaging, genomic sequencing, and real-time patient monitoring systems.",
  },
  {
    icon: "💳",
    title: "Fintech",
    description: "Low-latency inference for fraud detection, algorithmic trading, and risk assessment at enterprise scale.",
  },
  {
    icon: "🚗",
    title: "Autonomous Vehicles",
    description: "Real-time perception and decision-making pipelines powered by distributed GPU clusters with sub-millisecond latency.",
  },
  {
    icon: "🎮",
    title: "Gaming",
    description: "Scalable inference servers for NPC behavior, procedural content generation, and anti-cheat systems.",
  },
];

const UseCases = () => {
  return (
    <section className="bg-[#0a0a0f] py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-semibold text-[#f8fafc] md:text-5xl">
            Solutions for Every Scale
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#94a3b8]">
            From startup prototypes to production deployments serving millions, our platform adapts to your workload.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {USE_CASES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-[#13131a] p-8"
            >
              <div className="mb-6 h-1 w-12 rounded-full bg-[#6366f1]" />
              <span className="text-3xl">{item.icon}</span>
              <h3 className="mt-4 text-xl font-semibold text-[#f8fafc]">
                {item.title}
              </h3>
              <p className="mt-3 leading-relaxed text-[#94a3b8]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
