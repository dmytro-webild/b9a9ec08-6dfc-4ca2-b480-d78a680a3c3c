"use client";

import { useState } from "react";
import { Equal, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type NavLink = { text: string; href: string };

type NavbarProductBarProps = {
  brand?: string;
  logoPath?: string;
  links?: NavLink[];
  menuLinks?: NavLink[];
  button?: NavLink;
  className?: string;
};

const defaultLinks: NavLink[] = [
  { text: "How it works", href: "/#how-it-works" },
  { text: "Proof", href: "/#proof" },
  { text: "Our Story", href: "/our-story" },
  { text: "Waitlist", href: "/#waitlist" },
];

const NavbarProductBar = ({
  brand = "easy ed",
  links = defaultLinks,
  menuLinks = links,
  button = { text: "Join the waitlist", href: "/#waitlist" },
  className,
}: NavbarProductBarProps) => {
  const [open, setOpen] = useState(false);

  return (
    <header className={className}>
      <div className="fixed inset-x-0 top-0 z-50 border-b border-border/40 bg-background/85 backdrop-blur-[20px] backdrop-saturate-[1.8]">
        <nav aria-label="Main" className="mx-auto flex h-14 w-[min(100%-2.5rem,68rem)] items-center justify-between">
          <a href="/" aria-label={brand} className="flex items-center gap-2 font-heading text-xl font-bold tracking-tight text-foreground transition-opacity hover:opacity-90">
            <div className="flex size-8 items-center justify-center rounded-full bg-primary/20 p-1 border border-primary/40 overflow-hidden shrink-0">
              <img
                src="/easyed-logo.png"
                alt="Easy Ed logo"
                className="size-6 rounded-full object-contain"
              />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight">{brand}</span>
          </a>
          <div className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <a key={link.text} href={link.href} className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary">{link.text}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href={button.href} className="btn-primary text-sm px-4 py-1.5 h-8 font-semibold">{button.text}</a>
            <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="flex size-9 cursor-pointer items-center justify-center lg:hidden text-foreground"><Equal aria-hidden="true" strokeWidth={1.5} className="size-5" /></button>
          </div>
        </nav>
      </div>

      <div className={cn("fixed inset-0 z-[60] bg-background transition-[opacity,visibility] duration-300 lg:hidden", open ? "opacity-100" : "invisible opacity-0")}>
        <div className="flex h-14 items-center justify-between px-6 border-b border-border/40">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-full bg-primary/20 p-1 border border-primary/40 overflow-hidden shrink-0">
              <img
                src="/easyed-logo.png"
                alt="Easy Ed logo"
                className="size-6 rounded-full object-contain"
              />
            </div>
            <span className="font-heading text-xl font-bold">{brand}</span>
          </div>
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="flex size-9 cursor-pointer items-center justify-center text-foreground"><X aria-hidden="true" strokeWidth={1.5} className="size-5" /></button>
        </div>
        <nav aria-label="Menu" className="flex flex-col gap-6 px-8 pt-8">
          {menuLinks.map((link) => (
            <a key={link.text} href={link.href} onClick={() => setOpen(false)} className="text-2xl font-bold font-heading text-foreground hover:text-primary">{link.text}</a>
          ))}
          <a href={button.href} onClick={() => setOpen(false)} className="btn-primary mt-4 w-full text-center font-semibold py-3">{button.text}</a>
        </nav>
      </div>
    </header>
  );
};

export default NavbarProductBar;
