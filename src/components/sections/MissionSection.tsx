import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type MissionSectionProps = {
  label?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
  className?: string;
};

const MissionSection = ({
  label = "Our mission",
  title = "Learning? Come on man, that's too easy!",
  description = "School shouldn't feel impossible. Easy Ed exists to make learning easy for every student, starting with grades 8 to 12, then all of education. Clear explanations, smart practice and calm before every exam, for every subject and every exam board.",
  buttonText = "Join the waitlist",
  buttonHref = "/#waitlist",
  className,
}: MissionSectionProps) => {
  return (
    <section
      id="mission"
      aria-label={label}
      data-scene
      className={cn("w-full bg-[#FFD21F] text-[#14102B] py-20 lg:py-28 px-6 sm:px-10 overflow-hidden relative z-20", className)}
    >
      <div className="mx-auto w-[var(--container)] flex flex-col items-start text-left">
        <span className="inline-block rounded-full bg-[#14102B]/10 border border-[#14102B]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#14102B] mb-4">
          {label}
        </span>
        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-[#14102B] max-w-4xl mb-6 leading-[1.08]">
          {title}
        </h2>
        <p className="type-lead font-medium text-[#14102B]/90 max-w-3xl leading-relaxed mb-8 text-base sm:text-lg lg:text-xl">
          {description}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={buttonHref}
            className="bg-[#14102B] text-[#FFD21F] hover:bg-[#14102B]/90 font-bold px-8 py-3.5 rounded-full text-base sm:text-lg inline-flex items-center gap-2 transition-all shadow-xl hover:scale-[1.02]"
          >
            {buttonText}
          </a>
          <a
            href="/our-story"
            className="border-2 border-[#14102B] text-[#14102B] hover:bg-[#14102B]/10 font-bold px-8 py-3.5 rounded-full text-base sm:text-lg inline-flex items-center gap-2 transition-all"
          >
            Our Story &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
