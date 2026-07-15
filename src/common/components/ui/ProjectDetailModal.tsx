"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { X, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/common/constants/projects";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const [activeImage, setActiveImage] = useState(0);
  const gallery = project ? [project.mainImage, ...project.thumbnails] : [];

  useEffect(() => setActiveImage(0), [project]);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        setActiveImage((i) => (i + 1) % gallery.length);
      if (e.key === "ArrowLeft")
        setActiveImage((i) => (i - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, gallery.length, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
            >
              <X size={18} />
            </button>

            {/* Image side */}
            <div className="md:w-3/5 flex flex-col bg-neutral-100">
              <div className="relative w-full h-72 md:h-[26rem] shrink-0">
                <Image
                  src={gallery[activeImage]}
                  alt={`${project.title} photo ${activeImage + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover"
                />
                {gallery.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setActiveImage(
                          (i) => (i - 1 + gallery.length) % gallery.length,
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-white/85 hover:bg-white transition-colors shadow-sm"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      onClick={() =>
                        setActiveImage((i) => (i + 1) % gallery.length)
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-white/85 hover:bg-white transition-colors shadow-sm"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}
                <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-[#DBFFE7EB] text-[#2D762D] text-[12px] font-semibold tracking-wide px-2.5 py-1 rounded-full">
                  <MapPin size={16} />
                  {project.location}
                </div>
              </div>

              {gallery.length > 1 && (
                <div className="flex gap-1.5 px-3.5 py-2.5 bg-white overflow-x-auto">
                  {gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`rounded-md overflow-hidden shrink-0 p-0 bg-transparent cursor-pointer transition-all duration-200 border-2 ${
                        activeImage === idx
                          ? "border-secondary-1"
                          : "border-transparent opacity-70 hover:opacity-100"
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
              )}
            </div>

            {/* Details side */}
            <div className="md:w-2/5 p-6 md:p-7 overflow-y-auto">
              <p className="text-[14px] text-[#C8A97E] tracking-[0.07em] uppercase mb-2">
                {project.subtitle}
              </p>
              <h2 className="text-[22px] font-semibold leading-snug capitalize mb-4">
                {project.title}
              </h2>
              <p className="text-[14px] text-neutral-600 leading-relaxed">
                {project.summary}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
