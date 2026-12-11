"use client";

import Image from "next/image";
import { useState } from "react";
import { menu } from "@/lib/site";
import Reveal from "./Reveal";

export default function Menu() {
  const [active, setActive] = useState(menu[0].id);
  const current = menu.find((m) => m.id === active) ?? menu[0];

  return (
    <section id="menu" className="bg-panel py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-6 text-brand">02 // The menu</p>
            <h2 className="font-display text-6xl font-black uppercase leading-[0.85] md:text-8xl">Off the pit</h2>
          </div>
          <p className="max-w-xs border border-brand px-4 py-3 text-base font-medium leading-snug text-brand">
            By the pound, sauce on the side. When the tray is empty, we close.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <ul className="border-t border-ink/15" role="list">
            {menu.map((item) => {
              const isActive = item.id === active;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(item.id)}
                    onFocus={() => setActive(item.id)}
                    onClick={() => setActive(item.id)}
                    aria-pressed={isActive}
                    className="group grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-5 border-b border-ink/15 py-6 text-left"
                  >
                    <span className={`label ${isActive ? "text-brand" : "text-ink/70"}`}>{item.code}</span>
                    <span>
                      <span
                        className={`block font-display text-4xl font-extrabold uppercase leading-none transition-colors md:text-5xl ${
                          isActive ? "text-brand" : "group-hover:text-brand"
                        }`}
                      >
                        {item.name}
                      </span>
                      <span className="mt-2 block max-w-md text-base leading-relaxed text-ink/85">{item.blurb}</span>
                    </span>
                    <span className="whitespace-nowrap font-display text-2xl font-bold leading-none">{item.price}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="relative aspect-[4/5] overflow-hidden md:sticky md:top-28 md:self-start">
            {menu.map((item) => (
              <Image
                key={item.id}
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className={`object-cover transition-all duration-700 ${
                  item.id === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-6">
              <p className="label text-flame">Now showing</p>
              <p className="font-display text-3xl font-extrabold uppercase text-paper">{current.name}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
