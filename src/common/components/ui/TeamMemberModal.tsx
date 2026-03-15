import { TeamMember } from "@/common/types";
import { Button } from "./button";
import { X } from "lucide-react";
import Image from "next/image";

interface TeamMemberModalProps {
  member: TeamMember | null;
  onClose: () => void;
}

export default function TeamMemberModal({
  member,
  onClose,
}: TeamMemberModalProps) {
  if (!member) return null;

  return (
    <div
      className="fixed inset-0 bg-black/45 z-50 flex items-center justify-center p-4 sm:p-5 animate-[fadeIn_0.2s_ease] font-poppins text-sm md:text-base"
      onClick={onClose}
    >
      <div
        className="bg-[#f5f0eb] rounded-2xl p-6 sm:p-8 md:p-12 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl animate-[slideUp_0.25s_ease]"
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
      >
        {/* Close Button */}
        <Button
          onClick={onClose}
          className="bg-secondary-1/15 absolute top-3 right-3 sm:top-5 sm:right-5 text-sm sm:text-[15px] text-primary font-inter font-medium capitalize rounded-full hover:bg-secondary-1/25 transition-colors duration-150 shadow-md z-10"
        >
          <span className="hidden sm:inline">close</span>
          <X className="m-0 sm:ml-2" size={16} />
        </Button>

        {/* Top Section */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 mb-8 md:mb-12 mt-4 md:mt-0">
          {/* Photo */}
          <div className="w-full md:w-48 h-64 md:h-56 shrink-0 rounded-xl bg-[#d9cfc5] overflow-hidden flex items-center justify-center">
            {member.image ? (
              <Image
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
                width={192}
                height={224}
              />
            ) : (
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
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

          {/* Details */}
          <div className="flex-1">
            <h2 className="font-inter text-2xl md:text-[32px] font-semibold text-primary">
              {member.name}
            </h2>
            <p className="text-primary mb-4 md:mb-5 uppercase text-sm md:text-base">
              {member.role}
            </p>

            {/* Quote */}
            <p className="italic text-primary leading-relaxed relative py-4">
              <Image
                src={"/QuoteIcon.svg"}
                alt="icon"
                width={40}
                height={40}
                className="absolute -top-2 opacity-50"
              />
              {member.quote}
            </p>

            {/* Worked As */}
            {member.workedAs.length > 0 && (
              <div>
                <p className="font-inter font-semibold text-[#c49a4a] tracking-widest underline underline-offset-4 mb-2 uppercase">
                  Worked As
                </p>
                <ul className="list-disc list-inside marker:text-primary">
                  {member.workedAs.map((item: string, i: number) => (
                    <li
                      key={i}
                      className="text-sm text-[#5a4a3a] tracking-wide pl-4 relative leading-6"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Sections */}
        {member.sections.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-5">
            {member.sections.map((section, i: number) => (
              <div key={i}>
                <p className="font-inter font-semibold text-[#c49a4a] tracking-widest underline underline-offset-4 mb-3 uppercase">
                  {section.title}
                </p>
                <ul className="space-y-1 list-disc list-inside marker:text-primary">
                  {section.items.map((item: string, j: number) => (
                    <li
                      key={j}
                      className="font-poppins text-sm text-[#5a4a3a] tracking-wider relative pl-2 leading-5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px) } to { opacity: 1; transform: translateY(0) } }
      `}</style>
    </div>
  );
}
