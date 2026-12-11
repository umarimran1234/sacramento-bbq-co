import Image from "next/image";
import Reveal from "./Reveal";

const pillars = [
  { code: "001", title: "The cuts", copy: "Brisket, pork ribs, California tri-tip and pork shoulder, trimmed and seasoned in-house." },
  { code: "002", title: "The method", copy: "White oak, low and slow overnight. Bark first, tenderness second, sauce only if you ask." },
  { code: "003", title: "The crowd", copy: "Pop-ups, vineyard weddings and backyard parties. We show up with trays that empty fast." },
];

export default function Story() {
  return (
    <section id="story" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-14 md:grid-cols-2 md:items-center">
        <Reveal>
          <p className="label mb-6 text-brand">01 // The story</p>
          <h2 className="font-display text-6xl font-black uppercase leading-[0.85] md:text-8xl">
            Smoke is the <span className="text-brand">whole</span> recipe.
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-relaxed">
            We cook the old way: white oak, salt and pepper, and enough overnight hours that the bark tells the truth.
            Sacramento BBQ Co. is a pit crew for people who want meat with a smoke ring, not a shortcut.
          </p>
        </Reveal>
        <Reveal delay={150} className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="/images/gallery-tray.jpg"
            alt="Tray of sliced brisket, glazed ribs, pulled pork, beans and jalapeños"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <span className="label absolute bottom-4 left-4 bg-night/80 px-3 py-2 text-paper">Low & slow since day one</span>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-px border border-ink/10 bg-ink/10 md:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.code} delay={i * 120} className="bg-canvas p-8">
            <p className="label text-brand">{p.code} // {p.title}</p>
            <p className="mt-3 text-lg leading-relaxed">{p.copy}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
