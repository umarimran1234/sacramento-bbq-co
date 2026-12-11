import Image from "next/image";
import { contact, site } from "@/lib/site";
import Reveal from "./Reveal";

export default function Catering() {
  return (
    <section id="catering" className="relative isolate overflow-hidden py-28 text-paper md:py-40">
      <Image
        src="/images/gallery-pulling.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-30"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-night via-night/85 to-brand-deep/55" />

      <Reveal className="mx-auto max-w-5xl px-5 text-center md:px-8">
        <p className="label mb-6 text-flame">05 // Catering</p>
        <h2 className="font-display text-6xl font-black uppercase leading-[0.85] md:text-9xl">
          Feed the <span className="text-flame">whole</span> crew.
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-xl leading-relaxed text-paper">
          Weddings, vineyard dinners, office lunches and backyard birthdays. Tell us the headcount and the date, and
          we&apos;ll bring the pit.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${contact.email}?subject=Catering%20inquiry`}
            className="label bg-flame px-7 py-4 font-medium text-paper transition-colors hover:bg-paper hover:text-night"
          >
            Request a quote
          </a>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="label border border-paper/60 px-7 py-4 transition-colors hover:border-flame hover:text-flame"
          >
            Message {site.handle}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
