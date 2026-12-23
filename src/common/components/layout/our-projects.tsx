"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "../ui/button";
import ProjectCard from "../ui/ProjectCard";
import ProjectDetailModal from "../ui/ProjectDetailModal";
import useResponsive from "@/common/hooks/useCardPerView";
import { projects, type Project } from "@/common/constants/projects";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -100 : 100,
    opacity: 0,
  }),
};

export default function OurProjects() {
  const { cardsPerView, step } = useResponsive();
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const maxStart = Math.max(0, projects.length - cardsPerView);
  const safeStart = Math.min(startIndex, maxStart);

  const canPrev = safeStart > 0;
  const canNext = safeStart + cardsPerView < projects.length;

  const handlePrev = () => {
    if (!canPrev) return;
    setDirection(-1);
    setStartIndex((i) => Math.max(0, i - step));
  };

  const handleNext = () => {
    if (!canNext) return;
    setDirection(1);
    setStartIndex((i) => Math.min(maxStart, i + step));
  };

  const visible = projects.slice(safeStart, safeStart + cardsPerView);
  const dotCount = Math.ceil((projects.length - cardsPerView) / step) + 1;
  const activeDot = Math.round(safeStart / step);

  return (
    <>
      <section
        className="py-10 lg:py-14 font-poppins px-4 md:px-8"
        id="projects"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 lg:mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.3em] uppercase text-secondary-1 mb-2">
                Portfolio
              </p>
              <h2 className="m-0 font-inter text-[32px] font-extrabold text-primary tracking-tight uppercase">
                Our Projects
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs tracking-widest text-neutral-400 tabular-nums">
                {String(activeDot + 1).padStart(2, "0")} /{" "}
                {String(dotCount).padStart(2, "0")}
              </span>

              {/* Navigation Arrows */}
              <div className="flex gap-2">
                <Button
                  variant={"outline"}
                  size={"icon"}
                  onClick={handlePrev}
                  disabled={!canPrev}
                  aria-label="Previous projects"
                >
                  <ChevronLeft size={24} />
                </Button>
                <Button
                  variant={"outline"}
                  size={"icon"}
                  onClick={handleNext}
                  disabled={!canNext}
                  aria-label="Next projects"
                >
                  <ChevronRight className="p-0" size={24} />
                </Button>
              </div>
            </div>
          </div>

          {/* Cards */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={safeStart}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: 0.35,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="flex gap-5 justify-center py-2 px-2"
              >
                {visible.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onOpenDetails={setSelectedProject}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: dotCount }).map((_, i) => (
              <button
                key={i}
                aria-label={`Go to project page ${i + 1}`}
                aria-current={activeDot === i ? "page" : undefined}
                onClick={() => {
                  setDirection(i > activeDot ? 1 : -1);
                  setStartIndex(Math.min(i * step, maxStart));
                }}
                className={`h-2 rounded-full border-none cursor-pointer p-0 transition-all duration-300 ${
                  activeDot === i ? "w-6 bg-secondary-1" : "w-2 bg-secondary-2"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
