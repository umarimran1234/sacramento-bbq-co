import Image from "next/image";
import { gallery, site } from "@/lib/site";
import Reveal from "./Reveal";

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label mb-6 text-brand">03 // The gallery</p>
          <h2 className="font-display text-6xl font-black uppercase leading-[0.85] md:text-8xl">
            Bark, ring <span className="text-brand">&</span> smoke
          </h2>
        </div>
        <a
          href={site.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="label border border-ink/40 px-5 py-3 transition-colors hover:border-brand hover:text-brand"
        >
          Follow {site.handle} ↗
        </a>
      </Reveal>

      <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-3 md:auto-rows-[260px] md:grid-cols-4">
        {gallery.map((g, i) => (
          <Reveal key={g.src} delay={(i % 4) * 90} className={`group relative overflow-hidden ${g.className}`}>
            <Image
              src={g.src}
              alt={g.alt}
              fill
              sizes="(min-width: 768px) 50vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </Reveal>
        ))}
      </div>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/75">Stock photography from Wikimedia Commons, credited in the footer.</p>
    </section>
  );
}
