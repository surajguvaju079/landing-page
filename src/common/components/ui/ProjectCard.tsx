"use client";

import { MapPin } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    location: string;
    subtitle: string;
    mainImage: string;
    thumbnails: string[];
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [activeThumb, setActiveThumb] = useState(0);

  const currentImage =
    activeThumb === 0 ? project.mainImage : project.thumbnails[activeThumb - 1];

  return (
    <div className="group flex-1 max-w-[23.125rem] min-w-0 flex flex-col rounded-2xl overflow-hidden shadow-sm">
      {/* Main Image */}
      <div className="relative overflow-hidden max-w-[23.125rem] h-[17.1875rem]">
        <Image
          width={100}
          height={275}
          loading="eager"
          src={currentImage}
          alt={project.title}
          className="w-full h-[17.1875rem] object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Location Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-[#DBFFE7EB] text-[#2D762D] text-[12px] font-semibold tracking-wide px-2.5 py-1 rounded-full">
          <MapPin size={18} />
          {project.location}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-1.5 px-3.5 py-2.5">
        {project.thumbnails.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveThumb(idx)}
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
