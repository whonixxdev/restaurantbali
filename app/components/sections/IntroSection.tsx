"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "motion/react";

const SECTION_COLOR = "#F8F6EF";

const HEADING = "Six tables worth the journey across Bali";

const STATS = [
  { value: 6, label: "Restaurants" },
  { value: 6, label: "Regions" },
  { value: 4, label: "Criteria" },
];

interface CountUpProps {
  to: number;
}

function CountUp({ to }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });

  useEffect(() => {
    if (!inView || !ref.current) return;

    const node = ref.current;

    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (value) => {
        node.textContent = String(Math.round(value)).padStart(2, "0");
      },
    });

    return () => controls.stop();
  }, [inView, to]);

  return <span ref={ref}>00</span>;
}

export default function IntroSection() {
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
      className="relative z-10 flex min-h-screen w-full items-center px-6 py-28 text-[#1A1917] sm:px-12 lg:px-24"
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

      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-8 flex items-center gap-4">
          <span className="h-px w-12 bg-[#8A651A]" />
          <span className="font-serif text-sm font-medium uppercase tracking-[0.3em] text-[#8A651A]">
            The Guide
          </span>
        </div>

        <h2 className="max-w-5xl font-serif text-4xl font-normal leading-[1.05] tracking-tight text-[#1A1917] sm:text-6xl lg:text-7xl">
          {HEADING.split(" ").map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="mr-[0.25em] inline-block overflow-hidden py-[0.08em] align-bottom"
            >
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>

        <motion.p
          className="mt-10 max-w-xl font-sans text-base font-normal leading-7 text-[#4A463F] sm:text-lg"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
        >
          From the rice terraces of Ubud to the quiet northern coast, each
          restaurant in this guide was chosen for its food, its setting, and the
          care behind every plate.
        </motion.p>

        <div className="mt-16 grid grid-cols-3 gap-6 border-t border-[#1A1917]/15 pt-8">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-5xl font-normal text-[#1A1917] sm:text-7xl">
                <CountUp to={stat.value} />
              </p>
              <p className="mt-3 font-sans text-[0.65rem] font-medium uppercase tracking-[0.3em] text-[#4A463F] sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}