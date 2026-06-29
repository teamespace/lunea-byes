"use client";

import React from "react";

const CTA = () => {
  return (
    <section className="relative h-screen overflow-hidden bg-[#4a7c59] flex items-center justify-center">
      <div className="absolute top-[-15%] left-[-5%] h-[40vw] w-[40vw] rounded-full bg-white opacity-[0.03] max-md:h-[60vw] max-md:w-[60vw]" />
      <div className="absolute bottom-[-10%] right-[-8%] h-[35vw] w-[35vw] rounded-full bg-white opacity-[0.04] max-md:h-[50vw] max-md:w-[50vw]" />
      <div className="absolute top-[20%] right-[25%] h-[12vw] w-[12vw] rounded-full bg-white opacity-[0.02] max-md:h-[20vw] max-md:w-[20vw]" />
      <div className="absolute bottom-[25%] left-[20%] h-[8vw] w-[8vw] rounded-full bg-white opacity-[0.025] max-md:h-[14vw] max-md:w-[14vw]" />

      <div className="relative z-10 mx-auto w-[90%] max-w-3xl text-center">
        <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1] tracking-tight text-white">
          Ready to Transform Your Skin?
        </h2>

        <p className="mx-auto mt-6 w-full max-w-lg text-[1.05rem] leading-[1.7] text-white/80 md:mt-8">
          Join thousands of women who have discovered the power of nature-infused
          skincare. Your radiant journey begins with a single click.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 md:mt-12 md:flex-row">
          <button
            type="button"
            className="rounded-full bg-white px-10 py-3.5 font-semibold text-[#4a7c59] transition-colors hover:bg-white/90"
          >
            Shop Now
          </button>

          <button
            type="button"
            className="rounded-full border border-white px-10 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
