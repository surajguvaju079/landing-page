import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="premium-hero full-width">
      <Image
        src="/heroimage.png"
        alt="Warm, carefully crafted contemporary interior"
        fill
        className="object-cover object-center"
        priority
        sizes="100vw"
      />
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="eyebrow">
          <span /> Interior & exterior design · Nepal
        </p>
        <h1>
          Exceptional spaces.
          <br />
          <em>Made for you.</em>
        </h1>
        <p className="hero-description">
          Thoughtful design. Precise craftsmanship. We bring your vision to life
          with interiors that feel as beautiful as they look.
        </p>
        <div className="hero-actions">
          <Link href="#projects" className="premium-button">
            Explore our work <ArrowUpRight size={20} />
          </Link>
          <Link href="#contact" className="hero-secondary">
            Let’s create your space <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
      <div className="hero-bottom">
        <Link href="#whoweare">
          <ArrowDown size={17} /> Discover our studio
        </Link>
        <span>CONCEPT. CRAFT. COMPLETION.</span>
      </div>
    </section>
  );
}
