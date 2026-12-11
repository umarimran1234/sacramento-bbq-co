import { contact, site } from "@/lib/site";
import Reveal from "./Reveal";

export default function Visit() {
  return (
    <section id="visit" className="border-y border-ink/10 bg-inset py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:grid-cols-2 md:px-8">
        <Reveal>
          <p className="label mb-6 text-brand">04 // Where & when</p>
          <h2 className="font-display text-6xl font-black uppercase leading-[0.85] md:text-8xl">
            Follow the <span className="text-brand">smoke</span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed">
            We pop up around town and sell out most days. This week&apos;s spot goes up on Instagram. Message us there to hold a
            tray.
          </p>
        </Reveal>

        <Reveal delay={150} className="space-y-10">
          <div>
            <p className="label text-brand">Location</p>
            <p className="mt-2 font-display text-3xl font-bold uppercase">{contact.location}</p>
            <p className="mt-1 text-lg">Serving {contact.serviceArea}</p>
          </div>

          <div>
            <p className="label text-brand">Hours</p>
            <dl className="mt-3 divide-y divide-ink/15 border-y border-ink/15 text-lg">
              {contact.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-6 py-3">
                  <dt className="font-medium">{h.days}</dt>
                  <dd className="text-right font-semibold">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="label text-brand">Instagram</p>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block text-xl hover:text-brand">
                {site.handle}
              </a>
            </div>
            <div>
              <p className="label text-brand">Email</p>
              <a href={`mailto:${contact.email}`} className="mt-2 block text-xl hover:text-brand">
                {contact.email}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
