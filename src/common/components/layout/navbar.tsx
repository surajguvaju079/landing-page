"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { navLinks } from "@/common/constants/nav-links";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="top-0 left-0 right-0 fixed z-9999 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white bg-opacity-95 backdrop-blur-md rounded-full flex items-center justify-between px-6 md:px-8 py-2">
          {/* Logo */}
          <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="Standard Interior Pvt. Ltd Logo"
              width={60}
              height={40}
              priority
              className="w-12 md:w-14 h-auto"
            />
          </div>

          {/* Desktop Navigation Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative text-gray-700 hover:text-secondary-1 font-medium transition-colors duration-300 group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary-1 transition-all duration-300 ease-out group-hover:w-full rounded-full" />
              </Link>
            ))}
          </div>

          {/* Contact Button */}
          <Link
            href="#contact"
            className="hidden md:flex bg-white border-2 border-gray-800 text-gray-800 px-6 py-2 rounded-lg font-semibold items-center gap-2 hover:bg-primary hover:text-white transition duration-300"
          >
            Contact Us
            <ArrowRight size={18} />
          </Link>

          <button
            className="md:hidden text-gray-800 cursor-pointer hover:text-secondary-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden mt-2 bg-white rounded-2xl shadow-lg px-6 py-4 flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="relative w-fit text-gray-700 hover:text-secondary-1 font-medium transition-colors duration-300 group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary-1 transition-all duration-300 ease-out group-hover:w-full rounded-full" />
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="bg-white border-2 border-gray-800 text-gray-800 px-6 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-primary hover:text-white transition duration-300 w-fit"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
