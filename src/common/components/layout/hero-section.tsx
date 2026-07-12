import Image from "next/image";
import LinkButton from "./link-button";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="full-width relative w-full min-h-screen overflow-hidden">
      <Image
        src="/heroimage.png"
        alt="Hero background"
        fill
        className="object-cover object-center z-0"
        priority
      />

      <div className="absolute inset-0 bg-black/40 z-10 rounded-b-3xl" />

      <div className="relative z-20 h-full flex flex-col justify-center items-start px-4 sm:px-8 md:px-16 lg:px-20 pt-20">
        <div className="max-w-md md:max-w-lg space-y-6">
          <div className="uppercase">
            <p className="text-white text-sm md:text-base font-semibold tracking-wide uppercase">
              Welcome to Standard Interior
            </p>
            <h1 className="text-4xl font-oswald md:text-5xl lg:text-6xl font-bold text-white leading-tight text-pretty">
              Quality Craftsmanship
            </h1>
            <p className="text-2xl font-oswald md:text-3xl text-center font-semibold text-white mt-2">
              For Your Dream Spaces
            </p>
          </div>

          <p className="text-white text-sm md:text-base leading-relaxed opacity-90">
            Professional interior and exterior design management that exceeds
            expectations. From concept to completion, we deliver excellence.
          </p>

          <div className="pt-4">
            <LinkButton href="#services">
              Our Services
              <ArrowRight size={20} />
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
