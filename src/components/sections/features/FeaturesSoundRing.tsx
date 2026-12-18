import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import SoundRing from "@/components/kit/SoundRing";
import TypewriterText from "@/components/showcase/TypewriterText";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FeaturesSoundRingProps = {
  tag?: string;
  title?: string;
  typewriterWords?: string[];
  lead?: string;
  description?: string;
  stats?: { label?: string; value: string; description?: string }[];
  className?: string;
};

const defaultWords = [
  "saving your time",
  "saving your money",
  "saving your education",
  "saving your future"
];

const FeaturesSoundRing = ({
  tag,
  title,
  typewriterWords = defaultWords,
  lead,
  description = "A few lines that explain it.",
  stats = [],
  className,
}: FeaturesSoundRingProps) => (
  <section aria-label={title || typewriterWords[0]} data-scene className={cn("relative z-20 w-full overflow-clip bg-background pb-[var(--section-space)]", className)}>
    <div className="relative left-1/2 aspect-square w-[145vw] -translate-x-1/2 lg:w-[min(100%,84rem)] xl:w-[min(82vw,100rem)]">
      <SoundRing />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        {tag && <p className="type-lead uppercase tracking-wider font-semibold text-primary/90 mb-1">{tag}</p>}
        <TypewriterText
          as="h2"
          words={typewriterWords}
          speed={14}
          pause={1800}
          className="type-title mt-2 max-w-[16em] font-bold text-foreground text-center text-balance lg:mt-3 text-3xl sm:text-5xl lg:text-6xl xl:text-[5.5rem] xl:leading-[1.05]"
          wordClassName="text-primary font-black"
        />
      </div>
    </div>
    <div className="mx-auto w-[min(var(--container),66rem)] lg:-mt-6">
      <p className="type-card max-w-[26em] text-pretty text-[color:var(--feature-muted)]">
        {lead && <strong className="font-semibold text-foreground">{lead}</strong>} {description}
      </p>
      <div className="mt-12 grid grid-cols-2 gap-6 lg:mt-16 lg:gap-24">
        {stats.map((stat) => (
          <div key={stat.value} className="border-t border-muted-foreground pt-6">
            <p className="type-feature text-[color:var(--feature-muted)]">{stat.label}</p>
            <p className="type-title my-1 whitespace-nowrap">{stat.value}</p>
            <p className="type-feature max-w-[13em] text-balance text-[color:var(--feature-muted)]">{stat.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSoundRing;
