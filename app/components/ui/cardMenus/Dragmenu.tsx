"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ArrowUpRight, MapPin, ChevronLeft, ChevronRight } from "lucide-react";

export interface RestaurantItem {
  index: string;
  name: string;
  area: string;
  focus: string;
  about: string;
  imageUrl: string;
  mapsQuery: string;
  vibeNote: string;
}

interface DragmenuProps {
  items: RestaurantItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export default function Dragmenu({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: DragmenuProps) {
  const [dragY, setDragY] = useState(0);
  const startYRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  const item = activeIndex !== null ? items[activeIndex] ?? null : null;

  useEffect(() => {
    if (!item) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && activeIndex !== null) {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (event.key === "ArrowLeft" && activeIndex !== null) {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, activeIndex, items.length, onClose, onSelectIndex]);

  if (!item || activeIndex === null) return null;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    item.mapsQuery
  )}`;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startYRef.current = e.clientY;
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || startYRef.current === null) return;
    const delta = Math.max(0, e.clientY - startYRef.current);
    setDragY(delta);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    startYRef.current = null;

    if (dragY > 120) {
      setDragY(0);
      onClose();
    } else {
      setDragY(0);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} restaurant details`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/70 p-3 backdrop-blur-sm sm:p-6 md:p-10"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: dragY > 0 ? `translate3d(0, ${dragY}px, 0)` : undefined,
          transition: isDraggingRef.current ? "none" : "transform 260ms ease-out",
        }}
        className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border border-[#141311]/15 bg-[#F8F6EF] font-poppins text-[#141311] shadow-2xl lg:grid-cols-12"
      >
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="col-span-full flex cursor-grab touch-none items-center justify-center border-b border-[#141311]/10 bg-[#F8F6EF] py-2.5 active:cursor-grabbing lg:hidden"
        >
          <span className="h-1.5 w-12 rounded-full bg-[#141311]/25" />
        </div>

        <div className="relative min-h-[260px] bg-[#E8E2D2] sm:min-h-[340px] lg:col-span-6 lg:min-h-[520px]">
          <Image
            src={item.imageUrl}
            alt={`${item.name} in ${item.area}, Bali`}
            fill
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover"
          />
          <div className="absolute left-4 top-4 rounded-full bg-[#141311]/85 px-3.5 py-1.5 text-xs font-medium tracking-[0.16em] text-[#F8F6EF]">
            {item.index} · {item.area.toUpperCase()}
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8A651A]">
                  {item.focus}
                </p>
                <h3 className="mt-2 text-3xl font-medium tracking-tight text-[#141311] sm:text-4xl">
                  {item.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close restaurant details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#141311]/15 text-[#141311] transition-colors hover:bg-[#141311] hover:text-[#F8F6EF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 inline-flex items-center gap-2 text-sm text-[#4A463F]">
              <MapPin className="h-4 w-4 text-[#8A651A]" />
              <span>{item.area}, Bali, Indonesia</span>
            </div>

            <p className="mt-6 text-base leading-8 text-[#2D2A26]">
              {item.about}
            </p>

            <div className="mt-6 rounded-xl border border-[#141311]/12 bg-[#EFECE2] p-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8A651A]">
                Dining Note
              </p>
              <p className="mt-1.5 text-sm leading-6 text-[#3E3A34]">
                {item.vibeNote}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#141311]/12 pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onSelectIndex((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous restaurant"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#141311]/20 text-[#141311] transition-colors hover:border-[#141311] hover:bg-[#141311] hover:text-[#F8F6EF]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                aria-label="Next restaurant"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#141311]/20 text-[#141311] transition-colors hover:border-[#141311] hover:bg-[#141311] hover:text-[#F8F6EF]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <span className="ml-2 text-xs font-medium tracking-[0.14em] text-[#57524A]">
                {activeIndex + 1} / {items.length}
              </span>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#141311] px-5 py-3 text-sm font-medium text-[#F8F6EF] transition-colors hover:bg-[#8A651A]"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}