import { useEffect, useRef } from "react";
import { useScroll } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Icon from "@/components/kit/Icon";
import { localMediaSrc } from "@/components/kit/mediaSrc";
import { primeVideo } from "@/components/kit/videoPlayback";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FeaturesWornPortraitProps = {
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  posterSrc?: string;
  grainSrc?: string;
  videoAlt?: string;
  items?: { icon?: string; title: string; description?: string }[];
  className?: string;
};

const FeaturesWornPortrait = ({
  title = "One big idea.",
  description = "Three tools that turn stuck into sorted.",
  imageSrc,
  imageAlt = "App render",
  videoSrc,
  posterSrc,
  grainSrc,
  videoAlt = "",
  items = [],
  className,
}: FeaturesWornPortraitProps) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start 0.6", "end 0.5"] });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    primeVideo(video);
    let frame = 0;
    let time = -1;
    const step = () => {
      frame = requestAnimationFrame(step);
      if (!video.duration || video.seeking) return;
      const target = scrollYProgress.get() * (video.duration - 0.05);
      time = time < 0 ? target : time + (target - time) * 0.2;
      if (Math.abs(video.currentTime - time) > 0.012) video.currentTime = time;
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    observer.observe(video);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [scrollYProgress, videoSrc]);

  return (
    <section aria-label={title} data-scene className={cn("relative z-20 w-full overflow-x-clip bg-background pt-10", className)}>
      <div ref={frameRef} className="relative min-h-[38rem] lg:min-h-[48rem] w-full overflow-hidden flex flex-col items-center justify-between pb-32">
        <div className="relative z-20 mx-auto flex w-[var(--container)] flex-col items-center pt-8 text-center lg:pt-14">
          <h2 className="type-giant max-w-[12em] text-balance font-bold">{title}</h2>
          {description && <p className="type-lead mt-4 max-w-[32em] text-balance text-foreground/80">{description}</p>}
        </div>

        {imageSrc ? (
          <div className="relative my-8 z-10 flex justify-center items-center w-full max-w-md lg:max-w-lg px-6">
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl pointer-events-none scale-125" />
            <img src={localMediaSrc(imageSrc)} alt={imageAlt} className="relative z-10 max-h-[32rem] lg:max-h-[40rem] w-auto object-contain filter drop-shadow-[0_25px_40px_rgba(0,0,0,0.7)]" />
          </div>
        ) : (
          <video ref={videoRef} src={localMediaSrc(videoSrc)} poster={localMediaSrc(posterSrc)} muted playsInline preload="auto" aria-label={videoAlt} className="absolute inset-0 size-full object-cover" />
        )}

        {grainSrc && <div aria-hidden="true" style={{ backgroundImage: `url("${localMediaSrc(grainSrc)}")` }} className="absolute inset-0 bg-[length:256px_256px] opacity-35" />}
        <div className="absolute inset-x-0 bottom-0 h-[48%] bg-[linear-gradient(transparent,var(--background)_92%)] pointer-events-none" />
      </div>
      {items.length > 0 && (
        <div className="relative z-30 mx-auto -mt-20 grid w-[var(--container)] max-w-[84rem] gap-8 pb-[var(--section-space)] lg:-mt-28 lg:grid-cols-3 lg:gap-10 xl:gap-14">
          {items.map((item) => (
            <div key={item.title} className="kit-card p-8 border border-border/40 backdrop-blur-md rounded-2xl transition-all hover:border-primary/40">
              <Icon name={item.icon} aria-hidden="true" strokeWidth={1.5} className="mb-4 size-10 text-primary" />
              <h3 className="type-feature font-bold text-lg mb-2 text-foreground">{item.title}</h3>
              <p className="type-body text-foreground/75 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturesWornPortrait;
