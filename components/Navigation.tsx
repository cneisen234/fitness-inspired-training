"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SiteNavLink } from "@/lib/pilot-light";
import { Button, RoundButton } from "./Button";
import { EmblemBadge } from "./Logo";
import { useDialog } from "./use-dialog";

const SCROLLED_PX = 10;
const LINK_AFTER_LINK_MS = 60;

export default function Navigation({ links }: { links: SiteNavLink[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > SCROLLED_PX);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const overlayRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);
  useDialog(isOpen, close, overlayRef, toggleRef);

  const here = (href: string) => (pathname === href ? "page" : undefined);
  const bar = "block h-0.5 w-full origin-center rounded-full bg-current transition-all";

  return (
    <>
      <nav aria-label="Main" className={`sticky top-0 z-50 border-b transition-all ${scrolled ? "border-sky-deep/22 bg-cream/88 backdrop-blur-md" : "border-transparent bg-cream"}`}>
        <div className="container mx-auto flex h-18 items-center justify-between px-4 py-3">
          <Link href="/" className="group flex items-center gap-2.5" onClick={close}>
            <EmblemBadge />
            <span className="leading-none">
              <span className="block font-heading text-xl leading-none font-extrabold tracking-brand md:text-[1.35rem]">Fitness Inspired</span>
              <span className="mt-0.5 block text-[0.6rem] font-extrabold tracking-[0.32em] text-coral-ink uppercase">Training</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 text-sm font-bold lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={here(l.href)}
                  className="relative px-3.5 py-2 whitespace-nowrap transition-colors after:absolute after:bottom-0.5 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full hover:opacity-70 aria-[current]:text-sky-deep aria-[current]:after:bg-coral"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Button kind="small" href="/contact">
              Start Training
            </Button>
          </div>

          <div className="lg:hidden">
            <RoundButton look="menu" label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="phone-menu" ref={toggleRef} onClick={() => setIsOpen(!isOpen)}>
              <span aria-hidden="true" className="flex h-4 w-5 flex-col justify-between">
                <span className={`${bar} ${isOpen ? "translate-y-1.75 rotate-45" : ""}`} />
                <span className={`${bar} ${isOpen ? "opacity-0" : ""}`} />
                <span className={`${bar} ${isOpen ? "-translate-y-1.75 -rotate-45" : ""}`} />
              </span>
            </RoundButton>
          </div>
        </div>
      </nav>

      <div
        id="phone-menu"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!isOpen}
        className={`nav-overlay fixed inset-0 z-40 bg-ink transition-all duration-300 lg:hidden ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <div className="glow glow-top bg-radial from-sky to-transparent to-70% opacity-30" />
        <div className="glow glow-bottom bg-radial from-coral to-transparent to-70% opacity-25" />

        <div className="relative flex h-full flex-col overflow-y-auto px-8 pt-24 pb-10">
          <ul className="flex flex-1 flex-col justify-center space-y-1">
            {links.map((l, i) => (
              <li key={l.href} className={isOpen ? "fade-up" : ""} style={{ animationDelay: `${i * LINK_AFTER_LINK_MS}ms` }}>
                <Link href={l.href} onClick={close} aria-current={here(l.href)} className="block py-2.5 font-heading text-4xl leading-none font-extrabold tracking-brand text-bone transition-colors aria-[current]:text-coral">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-bone/20 pt-8">
            <p className="mb-4 text-sm text-bone/70">Ready to get started?</p>
            <Button kind="big" wide href="/contact" onClick={close}>
              Start Training
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
