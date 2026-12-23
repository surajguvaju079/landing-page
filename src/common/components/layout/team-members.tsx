"use client";

import type { TeamMember } from "@/common/types";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import TeamMemberCard from "../ui/TeamMemberCard";
import TeamMemberModal from "../ui/TeamMemberModal";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { teamMembers } from "@/common/constants/team-members";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
  }),
};

export default function TeamMembers() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState(0);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const safeStart = Math.min(currentIndex, teamMembers.length - 1);

  const canPrev = safeStart > 0;
  const canNext = safeStart + 1 < teamMembers.length;

  const prev = (): void => {
    if (!canPrev) return;
    setDirection(-1);
    setCurrentIndex((i) => i - 1);
  };

  const next = (): void => {
    if (!canNext) return;
    setDirection(1);
    setCurrentIndex((i) => i + 1);
  };

  return (
    <section className="py-10 lg:py-14 font-poppins px-4 md:px-8" id="team">
      <div className="max-w-7xl mx-auto">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 lg:mb-8">
          <h2 className="m-0 font-inter text-2xl md:text-[32px] font-extrabold text-primary tracking-tight uppercase">
            Team Members
          </h2>

          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <Button
              variant={"outline"}
              size={"icon"}
              onClick={prev}
              aria-label="Previous team member"
              disabled={!canPrev}
            >
              <ChevronLeft size={24} />
            </Button>
            <Button
              variant={"outline"}
              size={"icon"}
              onClick={next}
              aria-label="Next team member"
              disabled={!canNext}
            >
              <ChevronRight className="p-0" size={24} />
            </Button>
          </div>
        </div>

        {/* Card */}
        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: 0.35,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <TeamMemberCard
                member={teamMembers[currentIndex]}
                onViewProfile={setSelectedMember}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-2 mt-4">
          {teamMembers.map((_, i) => (
            <button
              key={i}
              aria-label={`View ${teamMembers[i].name}`}
              aria-current={i === currentIndex ? "true" : undefined}
              onClick={() => {
                setDirection(i > currentIndex ? 1 : -1);
                setCurrentIndex(i);
              }}
              className={`h-2 rounded-full border-0 cursor-pointer transition-all duration-300 ${
                i === currentIndex ? "w-6 bg-secondary-1" : "w-2 bg-secondary-2"
              }`}
            />
          ))}
        </div>

        {/* Modal */}
        <TeamMemberModal
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
        />
      </div>
    </section>
  );
}
