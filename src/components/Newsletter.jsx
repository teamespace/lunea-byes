"use client";

import React from "react";

const Newsletter = () => {
  return (
    <section className="bg-[#4a7c59] py-20">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <h2 className="mb-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
          Join Our Community
        </h2>

        <p className="mb-10 leading-relaxed text-white/80">
          Get exclusive skincare tips, early access to new products, and special
          offers delivered straight to your inbox.
        </p>

        <form
          className="mx-auto flex max-w-xl items-center gap-3"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Enter your email"
            required
            className="flex-1 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-white placeholder-white/50 outline-none focus:border-white/60"
          />

          <button
            type="submit"
            className="rounded-full bg-[#1b1b1b] px-8 py-3 font-semibold text-white transition-opacity hover:opacity-90"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
