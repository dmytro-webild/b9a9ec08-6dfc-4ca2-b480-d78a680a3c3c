"use client";

import { useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Icon from "@/components/kit/Icon";
import { headphoneCard, type HeadphoneCard } from "@/components/kit/headphoneStore";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type PricingProductBuyProps = {
  title?: string;
  name?: string;
  price?: string;
  description?: string;
  chips?: string[];
  primaryButton?: { text: string; href?: string };
  note?: string;
  items?: { icon?: string; title: string; description?: string }[];
  model?: HeadphoneCard;
  className?: string;
};

const DEFAULT_CHIPS = ["Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12", "Parent", "Teacher"];

const PricingProductBuy = ({
  title = "Be first when it drops.",
  name = "Easy Ed Waitlist",
  price = "Free to join",
  description = "Get early access, release updates and exclusive drops for your grade.",
  chips = DEFAULT_CHIPS,
  primaryButton = { text: "Join the waitlist" },
  note = "Early spots get in first. No spam, ever.",
  items = [
    { icon: "BookOpen", title: "Every subject", description: "CAPS, IEB, Cambridge and more" },
    { icon: "Sparkles", title: "Built to be affordable", description: "High quality study tools for every student" },
    { icon: "Smartphone", title: "Made for your phone", description: "Study anywhere, anytime on iOS and Android" }
  ],
  model,
  className,
}: PricingProductBuyProps) => {
  const [selectedChip, setSelectedChip] = useState("Grade 10");
  const form = useSiteForm();

  return (
    <section id="waitlist" aria-label={title} className={cn("w-full bg-background pb-[var(--section-space)] scroll-mt-14 text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <h2 className="type-section relative z-20 text-balance font-bold lg:w-3/4">{title}</h2>
        <div className="mt-8 grid items-center gap-8 overflow-hidden rounded-[var(--radius-card)] bg-card border border-border/40 p-6 text-card-foreground lg:mt-12 lg:min-h-[42rem] lg:grid-cols-2 lg:p-14 shadow-2xl">
          <div aria-hidden="true" className="relative h-[18rem] w-full lg:h-full flex items-center justify-center overflow-hidden rounded-[var(--radius-card)]">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,210,31,0.25)_0%,transparent_70%)] pointer-events-none z-0" />
            <img
              src="https://storage.googleapis.com/webild/users/user_3Nc2cQQeewc8IqrOdVfPRgvKEnN/uploaded-1797533723992-mb0aifxm.png"
              alt="Easy Ed preview"
              className="relative z-0 max-h-[85%] max-w-[85%] object-contain opacity-90 drop-shadow-[0_0_25px_rgba(255,210,31,0.4)]"
            />
            {model && <canvas {...headphoneCard(model)} className="absolute inset-0 z-10 size-full" />}
            <div className="absolute inset-0 z-0 pointer-events-none" />
          </div>

          <div className="relative z-20 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/30 px-3 py-1 text-xs font-semibold text-primary">
              <span className="size-2 rounded-full bg-primary" />
              {price}
            </div>

            <h3 className="type-section font-bold mt-4 text-foreground">{name}</h3>
            {description && <p className="type-body mt-2 max-w-[28em] text-foreground/80">{description}</p>}

            <div className="mt-6 w-full">
              <label className="text-xs font-bold uppercase tracking-wider text-foreground/75 block mb-2.5">
                Select your grade or role:
              </label>
              <div className="flex flex-wrap gap-2">
                {chips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setSelectedChip(chip)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border",
                      selectedChip === chip
                        ? "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(255,210,31,0.3)]"
                        : "bg-background/60 text-foreground/80 border-border/60 hover:border-primary/40"
                    )}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={form.onSubmit} className="mt-8 w-full max-w-md">
              {form.honeypot}
              <input type="hidden" name="grade_role" value={selectedChip} />
              
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email address..."
                  className="flex-1 rounded-full bg-background border border-border/80 px-5 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
                <button
                  type="submit"
                  disabled={form.sending}
                  className="btn-primary font-bold px-6 py-3 text-sm whitespace-nowrap shadow-[0_0_20px_rgba(255,210,31,0.3)] hover:shadow-[0_0_25px_rgba(255,210,31,0.5)] transition-all"
                >
                  {form.sending ? "Joining..." : primaryButton.text}
                </button>
              </div>

              {form.sent && (
                <p className="mt-3 text-sm font-semibold text-primary">
                  You're on the list! We'll notify you as soon as Easy Ed drops.
                </p>
              )}
              {form.failed && (
                <p className="mt-3 text-sm text-destructive">
                  Something went wrong. Please try again.
                </p>
              )}

              {note && <p className="type-small mt-3 text-foreground/60">{note}</p>}
            </form>
          </div>
        </div>

        {items.length > 0 && (
          <div className="relative z-20 mt-6 grid gap-6 lg:grid-cols-3">
            {items.map((item) => (
              <div key={item.title} className="rounded-[var(--radius-card)] bg-card border border-border/40 p-8 text-card-foreground min-h-[14rem] flex flex-col justify-between hover:border-primary/40 transition-colors">
                <Icon name={item.icon} aria-hidden="true" strokeWidth={1.5} className="size-9 text-primary" />
                <div>
                  <h4 className="type-lead font-bold text-foreground text-balance">{item.title}</h4>
                  <p className="type-body mt-2 text-foreground/75">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PricingProductBuy;
