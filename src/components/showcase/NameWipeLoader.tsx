"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type NameWipeLoaderProps = {
  name?: string;
  subtitle?: string;
  onComplete?: () => void;
  className?: string;
};

const EASE = CustomEase.create("name-wipe", "0.625, 0.05, 0, 1");

const NameWipeLoader = ({ name = "easy ed", subtitle = "worth the wait", onComplete, className }: NameWipeLoaderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const doneRef = useRef(onComplete);
  useEffect(() => {
    doneRef.current = onComplete;
  });

  useGSAP(
    () => {
      const finish = () => {
        setDone(true);
        doneRef.current?.();
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }
      gsap
        .timeline({ delay: 0.2, defaults: { ease: EASE }, onComplete: finish })
        .fromTo("[data-panel]", { yPercent: 100 }, { yPercent: 0, duration: 0.8 }, 0)
        .fromTo("[data-name]", { yPercent: 120 }, { yPercent: 0, duration: 0.8 }, 0.4)
        .fromTo("[data-sub]", { yPercent: 140, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7 }, 0.55)
        .set("[data-cover]", { autoAlpha: 0 })
        .to("[data-sub]", { yPercent: -110, opacity: 0, duration: 0.6 }, "+=0.7")
        .to("[data-name]", { yPercent: -110, duration: 0.7 }, "<0.1")
        .to("[data-panel]", { yPercent: -100, duration: 0.9 }, "<0.15");
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div ref={ref} role="status" aria-label="Loading" className={cn("fixed inset-0 z-[100] overflow-clip pointer-events-none", className)}>
      <div data-cover className="absolute inset-0 bg-[#14102B]" />
      <div data-panel aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center bg-[#FFD21F] px-5 text-[#14102B]">
        <div className="flex flex-col items-center overflow-hidden py-4">
          <p data-name className="font-heading font-extrabold pb-[0.05em] text-center text-[clamp(3.5rem,13vw,10rem)] leading-none tracking-tight text-[#14102B]">
            {name}
          </p>
          {subtitle && (
            <div className="overflow-hidden mt-3 sm:mt-5">
              <p data-sub className="font-sans font-bold text-white text-lg sm:text-2xl md:text-3xl tracking-[0.25em] uppercase text-center drop-shadow-md">
                {subtitle}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NameWipeLoader;
