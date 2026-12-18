import { useRef, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import GrainTitle from "@/components/kit/GrainTitle";
import { headphoneSlot, headphoneState, type HeadphoneSlot } from "@/components/kit/headphoneStore";
import { useJan13Countdown } from "@/components/utils/useJan13Countdown";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const modelShown = () => headphoneState.shown > 0.1;

type HeroProductTurnProps = {
  title?: string;
  pill?: string;
  tagline?: string;
  notes?: string[];
  primaryButton?: { text: string; href: string };
  model?: HeadphoneSlot;
  className?: string;
};

const HeroProductTurn = ({
  title = "Easy Ed",
  pill = "The official app drop. Coming soon",
  tagline = "Learning? Come on man, that's too easy!",
  notes = ["Free to join. Grades 8 to 12 first."],
  primaryButton = { text: "Join the waitlist", href: "/#waitlist" },
  model = {},
  className,
}: HeroProductTurnProps) => {
  const reduce = useReducedMotion() ?? false;
  const titleRef = useRef<HTMLHeadingElement>(null);
  const countdown = useJan13Countdown();
  const fit = Math.min(1.45, Math.max(0.75, 11 / Math.max(title.length, 1)));
  const { scrollY } = useScroll();
  const fade = useTransform(scrollY, [20, 160], [1, 0]);
  const visibility = useTransform(fade, (value) => (value > 0 ? "visible" : "hidden"));
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.28, 0.11, 0.32, 1] as const },
  });

  const pillText = countdown ? `App Drop: Jan 13, 2027 • ${countdown}` : pill;

  return (
    <section aria-label="Introduction" data-scene className={cn("relative h-svh min-h-[38rem] w-full overflow-x-clip pt-16", className)}>
      {pillText && (
        <motion.div {...rise(0.1)} className="absolute inset-x-0 top-[5.25rem] z-20 flex justify-center lg:top-[5.75rem]">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur-md shadow-md">
            <div className="flex size-5 items-center justify-center rounded-full bg-primary/20 p-0.5 overflow-hidden">
              <img src="/easyed-logo.png" alt="Easy Ed logo" className="size-4 rounded-full object-contain" />
            </div>
            <span className="size-2 rounded-full bg-primary animate-pulse" />
            {pillText}
          </span>
        </motion.div>
      )}
      <h1 ref={titleRef} style={{ "--fit": fit } as CSSProperties} className="absolute inset-x-0 top-[7.5rem] whitespace-nowrap bg-[linear-gradient(var(--foreground)_30%,rgba(255,247,219,0.6)_95%)] bg-clip-text text-center text-[calc(14vw*var(--fit))] font-bold leading-none tracking-[-0.02em] text-transparent lg:top-[calc(30svh-6vw*var(--fit))] lg:text-[calc(13vw*var(--fit))]">{title}</h1>
      <GrainTitle titleRef={titleRef} text={title} canStart={modelShown} />
      <div aria-hidden="true" {...headphoneSlot(model)} className="absolute inset-x-6 bottom-[13rem] top-[10rem] lg:inset-x-[24%] lg:bottom-[12rem] lg:top-[7rem]" />
      <motion.div style={{ opacity: fade, visibility }} className="absolute inset-x-0 bottom-[4svh] z-20 flex flex-col items-center px-5 text-center">
        {tagline && (
          <motion.p {...rise(0.3)} className="type-lead mb-4 max-w-[24em] font-medium text-foreground/90">
            "{tagline}"
          </motion.p>
        )}
        <motion.div {...rise(0.4)} className="flex flex-wrap items-center justify-center gap-3">
          <a href={primaryButton.href} className="btn-primary font-bold px-8 py-3.5 text-lg shadow-[0_0_25px_rgba(255,210,31,0.35)] hover:shadow-[0_0_35px_rgba(255,210,31,0.5)] transition-all">
            {primaryButton.text}
          </a>
          <a href="/our-story" className="btn-secondary font-bold px-7 py-3.5 text-lg shadow-md transition-all">
            Our Story &rarr;
          </a>
        </motion.div>
        <motion.div {...rise(0.5)} className="type-small mt-3.5 font-medium text-foreground/75">
          {notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroProductTurn;
