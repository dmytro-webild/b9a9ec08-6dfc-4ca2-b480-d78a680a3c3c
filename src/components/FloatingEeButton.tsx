"use client";

import { useJan13Countdown } from "@/components/utils/useJan13Countdown";

export default function FloatingEeButton() {
  const countdown = useJan13Countdown();

  return (
    <a
      href="#waitlist"
      aria-label="Official App Drop January 13th 2027 Waitlist"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-primary text-primary-foreground p-2 pr-5 shadow-[0_8px_30px_rgba(255,210,31,0.45)] border border-primary/80 backdrop-blur-md transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_12px_40px_rgba(255,210,31,0.65)] active:scale-95 group transform-gpu select-none"
    >
      <div className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-background p-0.5 shadow-inner">
        <img
          src="https://storage.googleapis.com/webild/users/user_3Nc2cQQeewc8IqrOdVfPRgvKEnN/uploaded-1797535657172-ltmpzx1n.png"
          alt="Easy Ed logo"
          className="size-7 rounded-full object-contain"
        />
        <span className="absolute -top-0.5 -right-0.5 size-3 rounded-full bg-emerald-400 border-2 border-primary animate-pulse" />
      </div>

      <div className="flex flex-col text-left font-sans">
        <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-primary-foreground/80">
          <span>Official App Drop</span>
          <span className="size-1 rounded-full bg-primary-foreground/60" />
          <span>Jan 13, 2027</span>
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="font-mono text-xs font-black tracking-tight text-primary-foreground bg-primary-foreground/10 px-2 py-0.5 rounded-full">
            {countdown}
          </span>
          <span className="text-xs font-bold underline underline-offset-2 opacity-90 group-hover:opacity-100">
            Join Waitlist &rarr;
          </span>
        </div>
      </div>
    </a>
  );
}
