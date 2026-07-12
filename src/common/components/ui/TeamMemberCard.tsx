"use client";

import type { TeamMember } from "@/common/types";
import Image from "next/image";
import { Button } from "./button";
import { ArrowRight } from "lucide-react";

interface TeamMemberCardProps {
  member: TeamMember;
  onViewProfile: (member: TeamMember) => void;
}

export default function TeamMemberCard({
  member,
  onViewProfile,
}: TeamMemberCardProps) {
  return (
    <div className="bg-secondary-2 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-start relative min-h-[13.75rem]">
      {/* Photo */}
      <div className="w-full md:w-44 h-64 md:h-52 shrink-0 rounded-xl bg-tertiary-5 overflow-hidden flex items-center justify-center">
        {member.image ? (
          <Image
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover"
            width={176}
            height={208}
          />
        ) : (
          <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill="#b0a090" />
            <path
              d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
              stroke="#b0a090"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 pt-2 w-full mt-4 md:mt-0">
        <h3 className="font-inter text-2xl md:text-[32px] font-bold text-primary">
          {member.name}
        </h3>
        <p className="font-poppins text-sm md:text-base text-tertiary-3 tracking-widest mb-3 md:mb-5 uppercase">
          {member.role}
        </p>

        <p className="font-poppins relative text-sm md:text-base italic text-tertiary-3 max-w-lg leading-relaxed pt-5">
          <Image
            src={"/QuoteIcon.svg"}
            alt="icon"
            width={32}
            height={32}
            className="absolute -top-2"
          />

          {member.quote}
        </p>

        <Button
          onClick={() => onViewProfile(member)}
          className="bg-secondary-1/15 mt-6 md:mt-0 w-max static md:absolute md:top-5 md:right-5 text-sm md:text-[15px] text-primary font-inter font-medium capitalize rounded-full hover:bg-secondary-1/25 transition-colors duration-150 shadow-md z-10"
        >
          <span>view profile</span>
          <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  );
}
