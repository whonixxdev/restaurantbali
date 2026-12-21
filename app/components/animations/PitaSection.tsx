"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ITEMS_TOP = [
  "Welcome to Bali",
  "Curated Dining in Bali",
  "Welcome to Bali",
  "Curated Dining in Bali",
];

const ITEMS_BOTTOM = [
  "Savor Bali Together",
  "Unforgettable Tables Await",
  "Savor Bali Together",
  "Unforgettable Tables Await",
];

const STEADY_SLOW_DURATION = 26;

export default function PitaSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackTopRef = useRef<HTMLDivElement>(null);
  const trackBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const trackTop = trackTopRef.current;
      const trackBottom = trackBottomRef.current;

      if (!trackTop || !trackBottom) return;

      const loopTop = gsap.to(trackTop, {
        xPercent: -50,
        repeat: -1,
        duration: STEADY_SLOW_DURATION,
        ease: "none",
        force3D: true,
      });

      const loopBottom = gsap.to(trackBottom, {
        xPercent: 0,
        repeat: -1,
        duration: STEADY_SLOW_DURATION,
        ease: "none",
        force3D: true,
      });
      gsap.set(trackBottom, { xPercent: -50 });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        loopTop.pause();
        loopBottom.pause();
        return;
      }

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => {
          loopTop.play();
          loopBottom.play();
        },
        onEnterBack: () => {
          loopTop.play();
          loopBottom.play();
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex h-[70vh] min-h-[460px] w-full items-center justify-center overflow-hidden bg-[#F8F6EF] font-poppins"
    >
      <p className="sr-only">
        Welcome to Bali. Curated dining experiences and memorable tables across the island.
      </p>

      <div
        aria-hidden="true"
        className="absolute z-20 w-[120vw] -rotate-[5deg] overflow-hidden bg-[#111111] py-4 text-[#F8F6EF] shadow-sm md:py-5"
      >
        <div
          ref={trackTopRef}
          className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
        >
          {[...ITEMS_TOP, ...ITEMS_TOP].map((item, index) => (
            <div key={index} className="flex items-center gap-8">
              <span className="text-xl font-medium tracking-wide md:text-3xl">
                {item}
              </span>
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#F8F6EF]/70 md:h-2.5 md:w-2.5" />
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute z-10 w-[120vw] rotate-[5deg] overflow-hidden bg-[#111111] py-4 text-[#F8F6EF]/90 md:py-5"
      >
        <div
          ref={trackBottomRef}
          className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
        >
          {[...ITEMS_BOTTOM, ...ITEMS_BOTTOM].map((item, index) => (
            <div key={index} className="flex items-center gap-8">
              <span className="text-xl font-medium tracking-wide md:text-3xl">
                {item}
              </span>
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#F8F6EF]/60 md:h-2.5 md:w-2.5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}