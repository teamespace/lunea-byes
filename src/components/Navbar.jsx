"use client";

import React from "react";

const Navbar = () => {
  return (
    <header className="fixed top-0 z-50 w-full px-4 py-4 sm:px-6">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-white">
          <svg className="h-6 w-6" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="16" cy="16" r="5" fill="currentColor" />
          </svg>
          <span className="text-base font-normal tracking-tight">Abstract Beauty</span>
        </a>

        <div className="hidden items-center gap-1 rounded-xl bg-white/90 p-1.5 shadow-sm backdrop-blur-sm md:flex">
          <nav className="flex items-center px-3">
            {["Products", "About", "Cart"].map((item) => (
              <a
                key={item}
                href="#"
                className="px-4 py-2 text-[11px] font-normal uppercase tracking-[0.12em] text-[#1b1b1b] transition-opacity hover:opacity-60"
              >
                {item}
              </a>
            ))}
          </nav>
          <a
            href="#"
            className="rounded-xl bg-[#1b1b1b] px-5 py-2.5 text-[11px] font-normal uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-90"
          >
            Shop Now
          </a>
        </div>

        <button
          type="button"
          className="rounded-xl bg-white/90 p-2.5 text-[#1b1b1b] md:hidden"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
