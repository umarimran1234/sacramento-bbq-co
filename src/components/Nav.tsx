"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#story", label: "Story" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        open
          ? "border-b border-ink/10 bg-canvas"
          : scrolled
            ? "border-b border-ink/10 bg-canvas/95 backdrop-blur-md"
            : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a
          href="#top"
          className={`font-display text-2xl font-extrabold uppercase tracking-wide ${solid ? "text-ink" : "text-paper"}`}
        >
          Sac BBQ <span className="text-flame">Co.</span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`label transition-colors hover:text-flame ${solid ? "text-ink/75" : "text-paper/80"}`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#catering"
              className="label bg-flame px-5 py-3 font-medium text-paper transition-colors hover:bg-paper hover:text-night"
            >
              Book catering
            </a>
          </li>
        </ul>

        <button
          type="button"
          className={`label border px-3 py-2 md:hidden ${
            solid ? "border-ink/30 text-ink" : "border-paper/40 text-paper"
          }`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="flex flex-col gap-1 px-5 pb-6 md:hidden">
          {[...links, { href: "#catering", label: "Book catering" }].map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-ink/10 py-3 font-display text-3xl font-bold uppercase text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
