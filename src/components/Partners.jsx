"use client";

const PARTNERS = ["NVIDIA", "AWS", "Google Cloud", "Azure", "Meta", "OpenAI"];

const Partners = () => {
  return (
    <section className="bg-[#13131a] py-20">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <h2 className="text-3xl font-semibold text-[#f8fafc]">
          Trusted by Industry Leaders
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[#94a3b8]">
          Powering AI workloads for the world&rsquo;s most innovative companies.
        </p>
        <div className="mt-14 grid grid-cols-3 items-center gap-6 md:grid-cols-6">
          {PARTNERS.map((name) => (
            <div
              key={name}
              className="rounded-xl bg-[#0a0a0f] p-6 text-lg font-medium text-[#94a3b8]"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
