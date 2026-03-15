"use client";

import { useEffect, useState } from "react";

function getCardsPerView(): number {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth < 768) return 1;
  if (window.innerWidth < 1024) return 2;
  if (window.innerWidth < 1440) return 3;
  return 4;
}

function getStep(): number {
  if (typeof window === "undefined") return 2;
  return window.innerWidth < 768 ? 1 : 2;
}

export default function useResponsive() {
  const [cardsPerView, setCardsPerView] = useState(3);
  const [step, setStep] = useState(2);

  useEffect(() => {
    const update = () => {
      setCardsPerView(getCardsPerView());
      setStep(getStep());
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return { cardsPerView, step };
}
