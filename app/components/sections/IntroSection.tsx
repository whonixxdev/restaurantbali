"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import MagneticWrapper from "../animations/MagneticWrapper";

const SECTION_COLOR = "#F8F6EF";

const PLACES = [
  { name: "Mozaic", area: "Ubud" },
  { name: "This Is Bali", area: "Ubud" },
  { name: "Shrimpis", area: "Seminyak" },
  { name: "Cuca", area: "Jimbaran" },
  { name: "Bubba Gump Shrimp", area: "Sanur"},
  { name: "Spice Beach", area: "Lovina"},
  { name: "Jatiluwih", area: "Tabanan"},
  { name: "NUSA", area: "Nusa Dua"}
];

export default function IntroSection() {
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"],
  });

  const curveControlPoint = useTransform(scrollYProgress, [0, 0.6], [100, 20]);

  const curvePath = useTransform(
    curveControlPoint,
    (val) => `M0,100 Q720,${val} 1440,100 L1440,100 L0,100 Z`
  );

  return (
    <section
      ref={sectionRef}
      id="explore"
      className="relative z-10 flex min-h-screen w-full flex-col items-center justify-between px-4 pt-24 pb-8 text-[#1A1917] sm:px-6 md:px-16 md:pt-32 md:pb-12 lg:px-32"
      style={{ backgroundColor: SECTION_COLOR }}
    >
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform -translate-y-[99%] pointer-events-none select-none">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 100"
          className="relative block w-full h-[60px] sm:h-[100px] md:h-[150px] lg:h-[200px]"
          preserveAspectRatio="none"
        >
          <motion.path d={curvePath} fill={SECTION_COLOR} />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto flex flex-col gap-6 md:gap-10 items-center my-auto w-full">
        <div className="flex flex-col gap-5 md:gap-9 max-w-4xl text-center mx-auto">
          <p className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[56px] font-medium leading-tight tracking-tight text-[#1A1917]">
            Bali has plenty of places to eat. This guide covers four of them, in Ubud, Seminyak, and Jimbaran.
          </p>

          <p className="text-[#4A463F] text-sm sm:text-base md:text-xl max-w-3xl mx-auto leading-relaxed font-normal">
            Each one serves a different kind of food: French cooking with Indonesian ingredients, Balinese street food, fresh seafood, and tapas. Use the guide to see what each place serves and where to find it.
          </p>
        </div>

        <ul className="grid w-full max-w-3xl grid-cols-2 gap-x-6 gap-y-6 border-t border-[#1A1917]/15 pt-6 text-left sm:grid-cols-4">
          {PLACES.map((place) => (
            <li key={place.name}>
              <p className="font-sans text-[0.65rem] font-medium uppercase tracking-[0.3em] text-[#8A651A] sm:text-xs">
                {place.area}
              </p>
              <p className="mt-2 font-serif text-xl font-medium text-[#1A1917] sm:text-2xl">
                {place.name}
              </p>
            </li>
          ))}
        </ul>

        <div className="w-full flex justify-center pt-2">
          <MagneticWrapper>

            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Link
                href="/explore"
                className="relative bg-[#1A1917] text-[#F8F6EF] text-[14px] sm:text-[15px] px-6 sm:px-8 py-3 sm:py-3.5 rounded-full flex items-center justify-center overflow-hidden border border-[#1A1917] shadow-sm"
              >
                <motion.div
                  className="absolute inset-0 bg-[#8A651A] z-0"
                  initial={{ x: "-100%" }}
                  animate={{ x: isHovered ? "0%" : "100%" }}
                  transition={{
                    type: "tween",
                    ease: "easeInOut",
                    duration: 0.25,
                  }}
                  style={{
                    left: isHovered ? "0%" : "auto",
                  }}
                />
                <span className="relative z-10 font-medium lowercase select-none flex overflow-hidden h-[22px] leading-[22px]">
                  {"explore".split("").map((char, index) => (
                    <span key={index} className="relative block h-full">
                      <motion.span
                        className="block"
                        animate={{ y: isHovered ? "-100%" : "0%" }}
                        transition={{
                          type: "tween",
                          ease: [0.215, 0.61, 0.355, 1],
                          duration: 0.3,
                          delay: index * 0.02,
                        }}
                      >
                        {char}
                      </motion.span>
                      <motion.span
                        className="absolute top-full left-0 block"
                        animate={{ y: isHovered ? "-100%" : "0%" }}
                        transition={{
                          type: "tween",
                          ease: [0.215, 0.61, 0.355, 1],
                          duration: 0.3,
                          delay: index * 0.02,
                        }}
                      >
                        {char}
                      </motion.span>
                    </span>
                  ))}
                </span>
              </Link>

              <div className="relative bg-[#1A1917] text-[#F8F6EF] p-3 sm:p-4 rounded-full aspect-square flex items-center justify-center overflow-hidden border border-[#1A1917] shadow-sm">
                <motion.div
                  className="absolute inset-0 bg-[#8A651A] z-0"
                  initial={{ x: "-100%" }}
                  animate={{ x: isHovered ? "0%" : "100%" }}
                  transition={{
                    type: "tween",
                    ease: "easeInOut",
                    duration: 0.25,
                  }}
                  style={{
                    left: isHovered ? "0%" : "auto",
                  }}
                />
                <div className="relative z-10 flex items-center justify-center">
                  <FiArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </div>
            </div>
          </MagneticWrapper>
        </div>
      </div>

      <div className="w-full flex justify-between items-center text-xs sm:text-sm text-[#4A463F] font-normal pt-4 md:pt-6 pb-2 md:pb-4 border-b border-[#1A1917]/15">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <FiArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span>Scroll to Explore</span>
        </div>
        <div>
          <span>Ubud · Seminyak · Jimbaran</span>
        </div>
      </div>
    </section>
  );
}