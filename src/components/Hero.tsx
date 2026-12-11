import Image from "next/image";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden text-paper">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-pit-ribs.jpg"
          alt="Racks of ribs smoking in an open barbecue pit"
          fill
          priority
          sizes="100vw"
          className="hero-push object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/55 to-night/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-night/80 via-night/20 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-10 pt-32 md:px-8 md:pb-14">
        <div className="hero-rise grid gap-8 md:grid-cols-[1fr_auto] md:items-end" style={{ animationDelay: "150ms" }}>
          <div className="max-w-md">
            <p className="label mb-4 text-flame">{site.handle} · Sacramento, CA</p>
            <h1 className="font-display text-3xl font-extrabold uppercase leading-none md:text-4xl">{site.tagline}</h1>
            <p className="mt-5 text-lg leading-relaxed text-paper">{site.description}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#menu" className="label bg-flame px-6 py-4 font-medium text-paper transition-colors hover:bg-paper hover:text-night">
              See the menu
            </a>
            <a href="#catering" className="label border border-paper/60 px-6 py-4 transition-colors hover:border-flame hover:text-flame">
              Book catering
            </a>
          </div>
        </div>

        <p
          aria-label={site.name}
          className="mt-8 font-display font-black uppercase leading-[0.8] tracking-tight md:mt-10"
        >
          <span className="hero-rise block text-[17.5vw] md:text-[16.5vw] xl:text-[15rem]" style={{ animationDelay: "350ms" }}>
            Sacramento
          </span>
          <span className="hero-rise block text-[17.5vw] text-flame md:text-[16.5vw] xl:text-[15rem]" style={{ animationDelay: "500ms" }}>
            BBQ Co.
          </span>
        </p>
      </div>
    </section>
  );
}
