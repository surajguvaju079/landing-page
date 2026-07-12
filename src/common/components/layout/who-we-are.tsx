import Image from "next/image";
import Link from "next/link";
import {
  promises,
  stats,
  visionMissionGoals,
} from "@/common/constants/who-we-are";
import { Check } from "lucide-react";

export default function WhoWeAre() {
  return (
    <section
      id="whoweare"
      className="w-full py-16 md:py-20 px-4 md:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Section - Image Grid */}
          <div className="flex flex-col gap-4">
            <div className="relative w-full h-72 md:h-96 rounded-3xl overflow-hidden">
              <Image
                src="/about1.png"
                alt="Modern luxury interior design"
                fill
                // sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>

            <div className="grid grid-cols-2 gap-4 h-[20rem] sm:h-[23.75rem] lg:h-[26.25rem]">
              <div className="relative w-full h-full rounded-3xl overflow-hidden">
                <Image
                  src="/about2.png"
                  alt="Interior hallway design"
                  fill
                  // sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-4 h-full">
                <div
                  className="relative w-full rounded-3xl overflow-hidden"
                  style={{ flex: "0 0 62%" }}
                >
                  <Image
                    src="/about3.png"
                    alt="Interior bedroom design"
                    fill
                    // sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div
                  className="relative w-full rounded-3xl overflow-hidden"
                  style={{ flex: "0 0 calc(38% - 16px)" }}
                >
                  <Image
                    src="/about4.png"
                    alt="Interior living room design"
                    fill
                    // sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="relative w-full h-44 md:h-52 rounded-3xl overflow-hidden">
              <Image
                src="/about5.png"
                alt="Interior bathroom design"
                fill
                // sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Section - Text Content */}
          <div className="space-y-8">
            <h2 className="font-oswald text-3xl uppercase md:text-4xl lg:text-5xl font-bold leading-tight">
              <p className="text-secondary-1 font-poppins font-semibold text-sm md:text-base tracking-widest uppercase">
                Who We Are
              </p>
              <span className="text-primary">One Creating Spaces That</span>
              <br />
              <span className="text-primary">Reflect </span>
              <span className="text-secondary-1">Your Unique Story</span>
            </h2>

            <p className="text-tertiary-2 text-sm md:text-base leading-relaxed text-justify">
              Welcome to our Standard Interior Pvt ltd, where we specialize in
              creating beautiful, functional, and inspiring spaces that reflect
              the unique personalities and lifestyles of our clients. Our
              company was founded with a mission to provide exceptional design
              services that elevate the quality of life for our clients, and we
              have been fulfilling this mission...
              <Link
                href="#"
                className="text-secondary-1 hover:text-primary font-semibold ml-1"
              >
                Read More
              </Link>
            </p>

            <div className="space-y-6">
              <h3 className="text-xl font-light text-tertiary-2">
                What we promise:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {promises.map((promise, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="bg-tertiary-1 rounded-full w-6 h-6 shrink-0 flex items-center justify-center">
                      <Check className="text-white" size={14} strokeWidth={3} />
                    </span>
                    <span className="text-tertiary-1 font-medium text-sm md:text-base">
                      {promise.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {visionMissionGoals.map(({ heading, width, text }) => (
                <div
                  key={heading}
                  className="bg-secondary-2 px-6 py-4 rounded-lg"
                >
                  <h4 className="text-primary font-bold text-xs md:text-base tracking-widest uppercase">
                    {heading}
                  </h4>
                  <div className={`${width} h-0.5 bg-primary mb-3`} />
                  <p className="text-tertiary-1 text-sm md:text-base font-medium uppercase">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-gray-200 pt-8 gap-4 sm:gap-0">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center flex-1">
                  <div className="text-center flex-1">
                    <p className="text-3xl md:text-4xl font-bold text-tertiary-1">
                      {stat.value}
                    </p>
                    <p className="text-tertiary-1 text-sm md:text-base font-medium">
                      {stat.label}
                    </p>
                  </div>
                  {index < stats.length - 1 && (
                    <span className="hidden sm:inline text-tertiary-1 text-4xl font-bold shrink-0">
                      ·
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
