"use client";

import { MapPin, Expand } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/common/constants/projects";

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
}

export default function ProjectCard({
  project,
  onOpenDetails,
}: ProjectCardProps) {
  const [activeThumb, setActiveThumb] = useState(-1);

  const currentImage =
    activeThumb === -1 ? project.mainImage : project.thumbnails[activeThumb];

  return (
    <div className="group flex-1 max-w-[23.125rem] min-w-0 flex flex-col rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
      {/* Main Image — click to open details */}
      <button
        type="button"
        onClick={() => onOpenDetails(project)}
        aria-label={`View details for ${project.title}`}
        className="relative overflow-hidden max-w-[23.125rem] h-[17.1875rem] w-full p-0 border-none cursor-pointer bg-transparent block text-left"
      >
        <Image
          width={370}
          height={275}
          loading="eager"
          src={currentImage}
          alt={project.title}
          className="w-full h-[17.1875rem] object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Hover scrim + expand hint */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="flex items-center gap-1.5 bg-white/95 text-[13px] font-semibold text-neutral-800 px-3.5 py-1.5 rounded-full shadow-sm">
            <Expand size={14} />
            View details
          </span>
        </div>

        {/* Location Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-[#DBFFE7EB] text-[#2D762D] text-[12px] font-semibold tracking-wide px-2.5 py-1 rounded-full">
          <MapPin size={18} />
          {project.location}
        </div>
      </button>

      {/* Thumbnails — swap preview only, doesn't open modal */}
      <div className="flex gap-1.5 px-3.5 py-2.5 overflow-x-auto">
        {project.thumbnails.map((img, idx) => (
          <button
            key={idx}
            aria-label={`View ${project.title} image ${idx + 1}`}
            onClick={(e) => {
              e.stopPropagation();
              setActiveThumb(idx);
            }}
            className={`rounded-md overflow-hidden shrink-0 p-0 bg-transparent cursor-pointer transition-all duration-200 border-2 ${
              activeThumb === idx ? "border-secondary-1" : "border-transparent"
            }`}
          >
            <Image
              src={img}
              alt=""
              className="w-[4.375rem] h-[4.375rem] object-cover"
              width={70}
              height={70}
            />
          </button>
        ))}
      </div>

      {/* Card Info */}
      <div className="px-4 pt-3.5 pb-5">
        <p className="text-[20px] font-semibold leading-snug capitalize">
          {project.title}
        </p>
        <p className="mt-1 text-[14px] text-[#C8A97E] tracking-[0.07em] uppercase">
          {project.subtitle}
        </p>
      </div>
    </div>
  );
}
