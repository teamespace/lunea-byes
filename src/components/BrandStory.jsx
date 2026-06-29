"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const INGREDIENTS = [
  {
    id: "safou",
    name: "Safou Oil",
    desc: "A unique African fruit oil rich in vitamins C and E, omega fatty acids, and antioxidants. Deeply nourishes, restores elasticity, and protects against environmental stressors.",
    img: "/assets/ingredients/safou-oik.png",
  },
  {
    id: "vitaminc",
    name: "Vitamin C",
    desc: "A potent antioxidant that brightens skin tone, boosts collagen production, and protects against free radical damage. Essential for a radiant, even complexion.",
    img: "/assets/ingredients/vitamin-c.png",
  },
  {
    id: "hyaluronic",
    name: "Hyaluronic Acid",
    desc: "Naturally occurring molecule that holds up to 1,000 times its weight in water. Delivers intense, lasting hydration and visibly plumps fine lines.",
    img: "/assets/ingredients/hyaluronic-acid.png",
  },
  {
    id: "vitamine",
    name: "Vitamin E",
    desc: "A powerful lipid-soluble antioxidant that strengthens the skin barrier, soothes inflammation, and enhances moisture retention for healthier-looking skin.",
    img: "/assets/ingredients/vitamin-e.png",
  },
  {
    id: "greentea",
    name: "Green Tea",
    desc: "Rich in polyphenols and catechins that calm irritation, reduce redness, and provide powerful antioxidant protection against environmental damage.",
    img: "/assets/ingredients/green-tea.png",
  },
  {
    id: "aloe",
    name: "Aloe Vera",
    desc: "Nature's soothing remedy. Hydrates, calms irritation, and supports skin repair with its unique blend of vitamins, minerals, and amino acids.",
    img: "/assets/ingredients/aloe-vera.png",
  },
];

const BrandStory = () => {
  const [activeId, setActiveId] = useState(INGREDIENTS[0].id);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        leftRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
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
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.dataset.ingredientId);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    section.querySelectorAll("[data-ingredient-id]").forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  const activeIngredient = INGREDIENTS.find((i) => i.id === activeId) || INGREDIENTS[0];

  return (
    <section ref={sectionRef} className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div ref={headerRef} className="flex items-center gap-2.5">
          <span className="h-2 w-2 bg-[#4a7c59]" />
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#5a5a5a]">Ingredients</span>
        </div>
        <h2 className="mt-4 text-4xl font-normal tracking-tight text-[#1b1b1b] md:text-5xl">
          Nature meets formulation
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/* Left: ingredient list */}
          <div ref={leftRef} className="flex flex-col items-start gap-1">
            {INGREDIENTS.map((item) => (
              <button
                key={item.id}
                data-ingredient-id={item.id}
                onMouseEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                className="group text-left transition-colors duration-100 ease-out"
                style={{ color: activeId === item.id ? "#1b1b1b" : "rgba(27,27,27,0.28)" }}
              >
                <span
                  className="block py-1 text-[clamp(2.25rem,7vw,4.5rem)] leading-[1.05] font-normal tracking-[-0.02em]"
                  style={{ fontFamily: "var(--font-rumelaz)" }}
                >
                  {item.name}
                </span>
              </button>
            ))}
          </div>

          {/* Right: desktop active image panel */}
          <div ref={rightRef} className="relative hidden lg:block">
            <div className="sticky top-32 flex h-[calc(100vh-10rem)] min-h-[560px] flex-col justify-between">
              {INGREDIENTS.map((item) => (
                <div
                  key={item.id}
                  className={`absolute inset-0 flex flex-col transition-opacity duration-300 ${
                    activeId === item.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="relative aspect-[4/5] w-full flex-1 overflow-hidden bg-[#f7f7f5]">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>

                  <div className="mt-6 max-w-md">
                    <p className="text-base leading-relaxed text-[#5a5a5a]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: sticky image + description per ingredient */}
        <div className="mt-8 lg:hidden">
          <div className="sticky top-24 z-10 mb-8 ml-auto aspect-[3/4] w-[42%] max-w-[180px] overflow-hidden bg-[#f7f7f5]">
            {INGREDIENTS.map((item) => (
              <img
                key={item.id}
                src={item.img}
                alt={item.name}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                  activeId === item.id ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          <div className="flex flex-col gap-16">
            {INGREDIENTS.map((item) => (
              <div key={item.id} data-ingredient-id={item.id} className="max-w-md">
                <h3 className="text-3xl font-normal tracking-tight text-[#1b1b1b]">{item.name}</h3>
                <p className="mt-3 text-base leading-relaxed text-[#5a5a5a]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
