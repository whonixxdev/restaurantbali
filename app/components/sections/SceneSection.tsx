"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import Dragmenu, { type RestaurantItem } from "@/app/components/ui/cardMenus/Dragmenu";

gsap.registerPlugin(ScrollTrigger);

const RESTAURANTS: RestaurantItem[] = [
  {
    index: "01",
    name: "Mozaic",
    area: "Ubud",
    focus: "Garden Tasting & Fine Dining",
    about:
      "Positioned in Ubud for travelers seeking a composed, multi-course evening anchored in tropical ingredients and quiet garden pacing.",
    vibeNote: "Best reserved in advance for an unhurried dinner under the canopy.",
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
    mapsQuery: "Mozaic Restaurant Gastronomic Ubud Bali",
  },
  {
    index: "02",
    name: "This Is Bali",
    area: "Ubud",
    focus: "Contemporary Archipelagic Kitchen",
    about:
      "A cultural stop in Ubud that frames familiar Indonesian flavors inside a modern, approachable dining room.",
    vibeNote: "Ideal when you want recognizable regional depth with a refined presentation.",
    imageUrl:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=80",
    mapsQuery: "This Is Bali Ubud Restaurant",
  },
  {
    index: "03",
    name: "Shrimpis",
    area: "Seminyak",
    focus: "Coastal Seafood & Casual Energy",
    about:
      "Built for Seminyak itineraries where visitors want lively beachside momentum paired with straightforward seafood plates.",
    vibeNote: "Works well for a relaxed late lunch or breezy sunset stop.",
    imageUrl:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=80",
    mapsQuery: "Shrimpis Restaurant Seminyak Bali",
  },
  {
    index: "04",
    name: "Cuca",
    area: "Jimbaran",
    focus: "Shared Tapas & Craft Plates",
    about:
      "Suited to guests around Jimbaran who prefer grazing across small, inventive dishes rather than committing to a single heavy entree.",
    vibeNote: "Great for tables that like sampling textures and sharing across courses.",
    imageUrl:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
    mapsQuery: "Cuca Restaurant Jimbaran Bali",
  },
  {
    index: "05",
    name: "Bubba Gump Shrimp",
    area: "Sanur",
    focus: "Familiar Group Dining",
    about:
      "A practical Sanur option for families and groups looking for recognizable portions, easy ordering, and relaxed waterfront timing.",
    vibeNote: "Straightforward menu navigation for mixed groups and families.",
    imageUrl:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80",
    mapsQuery: "Bubba Gump Shrimp Co Sanur Bali",
  },
  {
    index: "06",
    name: "Spice Beach",
    area: "Lovina",
    focus: "North Coast Leisure Dining",
    about:
      "Frames north-Bali travel around unhurried sea views, giving visitors staying near Lovina a clear anchor meal.",
    vibeNote: "Pair with a morning dolphin excursion or quiet coastal drive.",
    imageUrl:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=80",
    mapsQuery: "Spice Beach Club Lovina Bali",
  },
  {
    index: "07",
    name: "Jatiluwih",
    area: "Tabanan",
    focus: "Terrace Landscape & Regional Stops",
    about:
      "Pairs Tabanan's highland rice-terrace route with a scenic pause so dining feels integrated into the day trip itself.",
    vibeNote: "Best timed around midday light overlooking the terraced slopes.",
    imageUrl:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80",
    mapsQuery: "Jatiluwih Rice Terraces Tabanan Bali",
  },
  {
    index: "08",
    name: "NUSA",
    area: "Nusa Dua",
    focus: "Resort-Belt Destination Dining",
    about:
      "Addresses travelers based in Nusa Dua who want a defined, polished table without leaving the southern peninsula far behind.",
    vibeNote: "Clean fit for resort stays seeking a focused evening destination.",
    imageUrl:
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1400&q=80",
    mapsQuery: "Nusa Dua Bali Restaurant",
  },
];

const QUICK_STEPS = [
  { label: "Browse", detail: "Filter by island corridor" },
  { label: "Read", detail: "Compare mood and format" },
  { label: "Go", detail: "Open route and dine" },
];

export default function SceneSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rightTrackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rightTrack = rightTrackRef.current;

    if (!section || !rightTrack) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        const computeShift = () => {
          const trackHeight = rightTrack.scrollHeight;
          const viewHeight = window.innerHeight;
          return Math.max(0, (trackHeight - viewHeight) * 0.22);
        };

        gsap.fromTo(
          rightTrack,
          { y: 0 },
          {
            y: () => -computeShift(),
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
              invalidateOnRefresh: true,
            },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        id="about"
        className="relative z-10 w-full overflow-x-clip bg-[#F8F6EF] font-poppins text-[#141311]"
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 md:px-12 lg:px-16 lg:py-24">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="flex flex-col justify-between lg:sticky lg:top-24 lg:col-span-5 lg:min-h-[calc(100vh-8rem)]">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8A651A]">
                  About the Guide
                </p>

                <h2 className="mt-5 text-4xl font-medium leading-[1.12] tracking-tight text-[#141311] sm:text-5xl">
                  Built to bring travelers straight to Bali&apos;s best tables.
                </h2>

                <p className="mt-6 max-w-md text-base font-normal leading-8 text-[#3E3A34]">
                  Visitors arriving in Bali rarely lack options; they lose time
                  sifting through conflicting reviews. This guide narrows the
                  island to distinct stops across key regions so every meal fits
                  the route you are already taking.
                </p>
              </div>

              <div className="mt-10 border-t border-[#141311]/15 pt-6 lg:mt-12">
                <div className="grid grid-cols-3 gap-4">
                  {QUICK_STEPS.map((step) => (
                    <div key={step.label}>
                      <p className="text-sm font-medium text-[#141311]">
                        {step.label}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[#57524A]">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7">
                  <Link
                    href="/explore"
                    className="inline-flex items-center rounded-full bg-[#141311] px-6 py-3 text-sm font-medium text-[#F8F6EF] transition-colors duration-200 hover:bg-[#8A651A]"
                  >
                    Explore the restaurants
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                ref={rightTrackRef}
                className="flex flex-col border-t border-[#141311]/15 will-change-transform"
              >
                {RESTAURANTS.map((item, idx) => (
                  <button
                    key={`${item.name}-${item.area}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group w-full border-b border-[#141311]/15 py-8 text-left transition-colors hover:bg-[#F1EDE2]/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#8A651A]"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3 px-2">
                      <div className="flex items-baseline gap-4">
                        <span className="text-xs font-medium tracking-[0.18em] text-[#8A651A]">
                          {item.index}
                        </span>
                        <h3 className="text-2xl font-medium tracking-tight text-[#141311] transition-colors group-hover:text-[#8A651A]">
                          {item.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#57524A]">
                          {item.area}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#57524A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#8A651A]" />
                      </div>
                    </div>

                    <p className="mt-2 px-2 pl-10 text-xs font-medium uppercase tracking-[0.12em] text-[#8A651A]">
                      {item.focus}
                    </p>

                    <p className="mt-3 px-2 pl-10 text-base font-normal leading-7 text-[#3E3A34]">
                      {item.about}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Dragmenu
        items={RESTAURANTS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelectIndex={(nextIndex) => setActiveIndex(nextIndex)}
      />
    </>
  );
}