import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { localMediaSrc } from "@/components/kit/mediaSrc";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TallCard = { title: string; description?: string; headline?: string; stat?: string; imageSrc?: string; imageAlt?: string };

type FeaturesTallCardsProps = {
  title?: string;
  intro?: string;
  closeNote?: string;
  items?: TallCard[];
  className?: string;
};

const FeaturesTallCards = ({
  title = "Already proven on one of the hardest degrees there is.",
  intro = "Before school, we built Easy Ed for university actuarial science students, and they loved it. Inside:",
  closeNote = "If it makes actuarial science easy, imagine Grade 10 maths.",
  items = [],
  className,
}: FeaturesTallCardsProps) => {
  const railRef = useRef<HTMLDivElement>(null);
  const move = (direction: number) => railRef.current?.scrollBy({ left: direction * ((railRef.current.children[0] as HTMLElement).offsetWidth + 20), behavior: "smooth" });

  return (
    <section id="proof" aria-label={title} className={cn("w-full py-[var(--section-space)] scroll-mt-14 bg-background", className)}>
      <div className="mx-auto w-[var(--container)] max-w-[56rem] text-center">
        <h2 className="type-title relative z-20 text-balance font-bold">{title}</h2>
        {intro && <p className="type-lead mt-4 text-foreground/80 text-pretty">{intro}</p>}
      </div>

      <div className="mt-10 lg:mt-16">
        <div ref={railRef} className="relative z-20 flex snap-x scroll-px-[calc((100%-var(--container))/2)] gap-6 overflow-x-auto overflow-y-hidden px-[calc((100%-var(--container))/2)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => (
            <article key={item.title} className="w-[17.5rem] shrink-0 snap-start lg:w-[22rem]">
              <div className="relative h-[24rem] overflow-hidden rounded-2xl bg-card border border-border/40 p-8 flex flex-col justify-between text-card-foreground lg:h-[30rem] shadow-xl hover:border-primary/50 transition-colors group">
                <div className="absolute top-0 right-0 size-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors" />
                {item.imageSrc && <img src={localMediaSrc(item.imageSrc)} alt={item.imageAlt ?? ""} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover opacity-30" />}
                <div className="relative z-10">
                  {item.stat && <span className="type-giant text-primary font-bold block leading-none tracking-tight">{item.stat}</span>}
                  {item.headline && <p className="type-stat mt-4 font-semibold text-foreground">{item.headline}</p>}
                </div>
                <div className="relative z-10">
                  <h3 className="type-eyebrow font-bold text-foreground">{item.title}</h3>
                  {item.description && <p className="type-body mt-2 text-foreground/70">{item.description}</p>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="relative z-20 mx-auto mt-8 flex w-[var(--container)] items-center justify-between gap-4">
        {closeNote ? (
          <p className="type-lead font-semibold text-primary max-w-[32em] text-balance">
            "{closeNote}"
          </p>
        ) : <div />}
        <div className="flex gap-3">
          <button type="button" aria-label="Previous" onClick={() => move(-1)} className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"><ChevronLeft aria-hidden="true" className="size-5" /></button>
          <button type="button" aria-label="Next" onClick={() => move(1)} className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"><ChevronRight aria-hidden="true" className="size-5" /></button>
        </div>
      </div>
    </section>
  );
};

export default FeaturesTallCards;
