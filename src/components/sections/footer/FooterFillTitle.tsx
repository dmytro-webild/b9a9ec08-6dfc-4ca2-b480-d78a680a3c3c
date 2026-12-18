import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AutoFillText from "@/components/animation/AutoFillText";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterFillTitleProps = {
  title?: string;
  motto?: string;
  instagram?: string;
  copyright?: string;
  className?: string;
};

const FooterFillTitle = ({
  title = "easy ed",
  motto = "Learning? Come on man, that's too easy!",
  instagram = "@_easyed_",
  copyright = "© 2026 Easy Ed",
  className,
}: FooterFillTitleProps) => (
  <footer aria-label="Footer" className={cn("relative z-20 w-full bg-background border-t border-border/40 text-foreground pt-12 pb-8 lg:pt-16 lg:pb-12", className)}>
    <div className="mx-auto w-[var(--container)] flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex size-9 items-center justify-center rounded-full bg-primary/20 p-1 border border-primary/40 overflow-hidden shrink-0">
              <img
                src="/easyed-logo.png"
                alt="Easy Ed logo"
                className="size-7 rounded-full object-contain"
              />
            </div>
            <span className="font-heading text-2xl font-bold tracking-tight">{title}</span>
          </div>
          {motto && <p className="type-lead font-medium text-foreground/80 max-w-md">"{motto}"</p>}
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-sm font-medium">
          <a
            href="https://instagram.com/_easyed_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card px-4 py-2 text-foreground/90 transition-colors hover:border-primary hover:text-primary"
          >
            <svg aria-hidden="true" className="size-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            Instagram {instagram}
          </a>
        </div>
      </div>

      <AutoFillText paddingY="" className="bg-[linear-gradient(var(--foreground)_30%,rgba(255,247,219,0.4)_95%)] bg-clip-text pt-[0.04em] font-bold tracking-tight text-transparent">{title}</AutoFillText>

      <div className="flex flex-col sm:flex-row items-center justify-between border-t border-border/30 pt-6 text-xs text-foreground/60">
        <p>{copyright}</p>
        <p>Pre-launch Drop • Grades 8 to 12</p>
      </div>
    </div>
  </footer>
);

export default FooterFillTitle;
