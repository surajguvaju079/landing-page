"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "@/common/constants/nav-links";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const close = () => {
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "Tab") {
        const items = [
          toggleRef.current,
          ...Array.from(
            panelRef.current?.querySelectorAll<HTMLElement>("a") ?? [],
          ),
        ].filter(Boolean) as HTMLElement[];
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const media = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (media.matches) close();
    };
    document.addEventListener("keydown", onKey);
    media.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      {menuOpen && (
        <div
          className="nav-backdrop"
          onClick={() => {
            setMenuOpen(false);
            toggleRef.current?.focus();
          }}
          aria-hidden="true"
        />
      )}
      <nav className="nav-shell" aria-label="Main navigation">
        <Link
          href="/#"
          className="brand"
          aria-label="Standard Interior home"
          onClick={() => setMenuOpen(false)}
        >
          <Image src="/logo.png" alt="" width={56} height={56} priority />
          <span>
            STANDARD<span>INTERIOR PVT. LTD.</span>
          </span>
        </Link>
        <div className="desktop-nav">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
        <Link className="nav-cta" href="#contact">
          Let’s talk <ArrowUpRight size={17} />
        </Link>
        <button
          ref={toggleRef}
          className="menu-toggle"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        {menuOpen && (
          <div id="mobile-navigation" ref={panelRef} className="mobile-nav">
            <p className="eyebrow">Explore Standard Interior</p>
            {navLinks.map((link, index) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => {
                  setMenuOpen(false);
                  toggleRef.current?.focus();
                }}
              >
                <span className="nav-number">0{index + 1}</span>
                {link.label}
                <ArrowUpRight size={19} />
              </Link>
            ))}
            <Link
              href="#contact"
              className="mobile-contact"
              onClick={() => {
                setMenuOpen(false);
                toggleRef.current?.focus();
              }}
            >
              Start your project <ArrowUpRight size={20} />
            </Link>
            <p className="mobile-note">
              Thoughtful spaces. Beautifully crafted.
              <br />
              Lalitpur, Nepal
            </p>
          </div>
        )}
      </nav>
    </header>
  );
}
