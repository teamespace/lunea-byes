"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const topRef = useRef(null);
  const gridRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        topRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footer,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        gridRef.current?.children || [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        bottomRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: bottomRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-white text-[#1b1b1b]">
      {/* Top Bar */}
      <div ref={topRef} className="mx-auto max-w-[1400px] px-4 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1b1b1b]/10 py-6">
          <div className="flex flex-wrap items-center gap-6" />
        </div>
      </div>

      {/* Main Links Grid */}
      <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-6">
        <div ref={gridRef} className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-5">
          {/* Customer Care */}
          <div>
            <h4 className="mb-6 text-[11px] font-normal uppercase tracking-[0.12em]">
              Customer Care
            </h4>
            <ul className="space-y-3">
              {[
                "Contact Us",
                "FAQs",
                "Shipping & Returns",
                "Track Order",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[13px] leading-relaxed transition-opacity hover:opacity-60"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-6 text-[11px] font-normal uppercase tracking-[0.12em]">
              Company
            </h4>
            <ul className="space-y-3">
              {["Our Story", "Careers", "Sustainability", "Ingredients", "Press"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[13px] leading-relaxed transition-opacity hover:opacity-60"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-6 text-[11px] font-normal uppercase tracking-[0.12em]">
              Legal & Privacy
            </h4>
            <ul className="space-y-3">
              {[
                "Privacy Policy",
                "Cookie Policy",
                "Terms of Service",
                "Website Terms of Use",
                "Compliance",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[13px] leading-relaxed transition-opacity hover:opacity-60"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
              <div className="max-w-sm">
                <h4 className="mb-6 text-[11px] font-normal uppercase tracking-[0.12em]">
                  Subscribe to Our Newsletter
                </h4>
                <p className="mb-4 text-[13px] leading-relaxed opacity-80">
                  <a href="#" className="underline underline-offset-4 transition-opacity hover:opacity-60">
                    Sign up
                  </a>{" "}
                  for LUNEA emails and receive the latest news from the Maison, including exclusive online pre-launches and new collections.
                </p>
              </div>
              <div className="flex gap-5">
                {["Instagram", "TikTok", "LinkedIn"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="text-[13px] underline underline-offset-4 transition-opacity hover:opacity-60"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div ref={bottomRef} className="mx-auto max-w-[1400px] px-4 md:px-6">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-[#1b1b1b]/10 py-10 md:flex-row md:items-end">
          <div className="text-[64px] font-normal leading-none tracking-tight md:text-[96px] lg:text-[120px]">
            LUNEA
          </div>
          <p className="text-[11px] font-normal uppercase tracking-[0.12em] opacity-60">
            © LUNEA - All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
