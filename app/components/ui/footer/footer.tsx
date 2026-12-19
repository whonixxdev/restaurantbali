"use client";

import { useLenis } from "lenis/react";
import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import type { MouseEvent } from "react";

const FOOTER_COLOR = "#1E1B17";

const SITE_NAME = "Bali Dining Guide";

const YEAR = new Date().getFullYear();

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "explore", label: "Explore" },
  { id: "regions", label: "Regions" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
  { id: "reservations", label: "Reservations" },
];

interface Place {
  name: string;
  area: string;
  query: string;
  href?: string;
}

const PLACES: Place[] = [
  {
    name: "Mozaic",
    area: "Ubud",
    query: "Mozaic Restaurant Gastronomique Ubud Bali",
  },
  {
    name: "This Is Bali",
    area: "Ubud",
    query: "This Is Bali Balinese Food & Desserts Ubud",
  },
  {
    name: "Shrimpis",
    area: "Seminyak",
    query: "Shrimpis Restaurant Seminyak Bali",
  },
  {
    name: "Cuca",
    area: "Jimbaran",
    query: "Cuca Restaurant Jimbaran Bali",
  },
];

const buildMapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export default function Footer() {
  const lenis = useLenis();

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);

    if (!target) {
      return;
    }

    event.preventDefault();

    if (lenis) {
      lenis.scrollTo(target, { duration: 1.4 });
      return;
    }

    target.scrollIntoView({ behavior: "smooth" });
  };

  const handleBackToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.6 });
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="relative z-10 w-full px-6 pt-12 pb-6 text-[#F4EFE6] sm:px-12 sm:pt-14 lg:px-24"
      style={{ backgroundColor: FOOTER_COLOR }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between md:col-span-2 lg:col-span-5">
            <div>
              <p className="font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                {SITE_NAME}
              </p>

              <p className="mt-4 max-w-md font-sans text-sm font-light leading-6 text-[#F4EFE6]/70 sm:text-base">
                A short guide to restaurants in Bali. Find where to eat, what each
                place serves, and how to get there.
              </p>
            </div>

            <p className="mt-6 font-sans text-xs font-light tracking-wide text-[#F4EFE6]/60 sm:text-sm">
              build by radyea
            </p>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-3">
            <p className="font-sans text-[0.65rem] font-medium uppercase tracking-[0.3em] text-[#d9b45f] sm:text-xs">
              Navigation
            </p>

            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => handleNavClick(event, link.id)}
                    className="relative inline-block font-sans text-sm font-light text-[#F4EFE6]/80 transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#d9b45f] after:transition-transform after:duration-300 hover:text-[#F4EFE6] hover:after:scale-x-100 focus-visible:text-[#F4EFE6] focus-visible:outline-none focus-visible:after:scale-x-100 sm:text-base"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="font-sans text-[0.65rem] font-medium uppercase tracking-[0.3em] text-[#d9b45f] sm:text-xs">
              Find the restaurants
            </p>

            <ul className="mt-4 flex flex-col">
              {PLACES.map((place) => (
                <li
                  key={place.name}
                  className="border-b border-[#F4EFE6]/10 first:border-t"
                >
                  <a
                    href={place.href ?? buildMapsUrl(place.query)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${place.name}, ${place.area}, open in Google Maps`}
                    className="group flex items-center justify-between gap-4 py-3 focus-visible:outline-none"
                  >
                    <span className="flex flex-col">
                      <span className="font-serif text-xl font-medium leading-tight transition-colors duration-300 group-hover:text-[#d9b45f] group-focus-visible:text-[#d9b45f] sm:text-2xl">
                        {place.name}
                      </span>
                      <span className="mt-0.5 font-sans text-xs font-light text-[#F4EFE6]/60 sm:text-sm">
                        {place.area}
                      </span>
                    </span>

                    <FiArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#F4EFE6]/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#d9b45f] group-focus-visible:text-[#d9b45f] sm:h-5 sm:w-5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#F4EFE6]/10 pt-5 sm:mt-12">
          <p className="max-w-2xl font-sans text-xs font-light leading-6 text-[#F4EFE6]/55">
            Menus and opening hours can change, so please check with each
            restaurant before you visit. Restaurant names, photos, and
            trademarks belong to their respective owners.
          </p>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-sans text-xs font-light text-[#F4EFE6]/60 sm:text-sm">
              © {YEAR} {SITE_NAME}. All rights reserved.
            </p>

            <button
              type="button"
              onClick={handleBackToTop}
              className="group inline-flex w-fit cursor-pointer items-center gap-2 font-sans text-xs font-light text-[#F4EFE6]/80 transition-colors duration-300 hover:text-[#d9b45f] focus-visible:text-[#d9b45f] focus-visible:outline-none sm:text-sm"
            >
              <span>Back to top</span>
              <FiArrowUp
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}