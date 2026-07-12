"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { specializations } from "@/common/constants/specializations";

export default function Specialization() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const card = scrollContainerRef.current.querySelector(
        "div > div",
      ) as HTMLElement;
      const cardWidth = card ? card.offsetWidth + 24 : 312;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -cardWidth : cardWidth,
        behavior: "smooth",
      });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <section
      id="specialization"
      className="w-full py-16 md:py-24 px-4 md:px-8 bg-secondary-3"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-tertiary-3">
            OUR SPECIALIZATION
          </h2>
          <div className="flex gap-3">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`p-2 rounded-lg border-2 shadow-xl cursor-pointer transition-all duration-200 ${
                canScrollLeft
                  ? "border-gray-300 hover:border-gray-400 text-gray-600 hover:text-gray-800"
                  : "border-gray-200 text-gray-300 cursor-not-allowed"
              }`}
              aria-label="Scroll left"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`p-2 rounded-lg border-2 shadow-xl cursor-pointer transition-all duration-200 ${
                canScrollRight
                  ? "border-gray-300 hover:border-gray-400 text-gray-600 hover:text-gray-800"
                  : "border-gray-200 text-gray-300 cursor-not-allowed"
              }`}
              aria-label="Scroll right"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Scrollable Container */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="overflow-x-auto p-4 sm:p-6 lg:p-8 rounded-2xl bg-tertiary-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="flex gap-6">
            {specializations.map((spec) => {
              const IconComponent = spec.icon;
              return (
                <div
                  key={spec.id}
                  className="shrink-0 w-72 bg-tertiary-5 rounded-md p-8 shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <div className="mb-6">
                    <IconComponent
                      size={48}
                      className="text-tertiary-3"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="uppercase text-xl font-bold mb-4 text-tertiary-3">
                    {spec.title}
                  </h3>
                  <p className="text-gray-800 text-sm leading-relaxed">
                    {spec.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
