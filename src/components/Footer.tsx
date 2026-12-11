import { contact, photoCredits, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-panel">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="font-display text-5xl font-black uppercase leading-none">
              Sacramento <span className="text-brand">BBQ Co.</span>
            </p>
            <p className="mt-4 max-w-sm text-lg leading-relaxed">{site.tagline}</p>
          </div>
          <div className="space-y-2 text-lg">
            <p className="label text-brand">Say hi</p>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-brand">
              Instagram {site.handle}
            </a>
            <a href={`mailto:${contact.email}`} className="block hover:text-brand">
              {contact.email}
            </a>
          </div>
          <div className="space-y-2 text-lg">
            <p className="label text-brand">Jump to</p>
            {["story", "menu", "gallery", "visit", "catering"].map((id) => (
              <a key={id} href={`#${id}`} className="block capitalize hover:text-brand">
                {id}
              </a>
            ))}
          </div>
        </div>

        {/* <details className="mt-14 border-t border-ink/10 pt-6">
          <summary className="cursor-pointer text-base font-semibold hover:text-brand">Photo credits, Wikimedia Commons</summary>
          <ul className="mt-4 grid gap-x-8 gap-y-2 text-base leading-relaxed text-ink/80 sm:grid-cols-2">
            {photoCredits.map((c) => (
              <li key={c.url}>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/30 underline-offset-2 hover:text-brand">
                  {c.title}
                </a>{" "}
                by {c.author}, {c.license}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-base leading-relaxed text-ink/70">
            Photos are illustrative stock images, not Sacramento BBQ Co.&apos;s own food. Used under their respective licenses.
          </p>
        </details> */}

        <p className="mt-10 text-base font-medium text-ink/70">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
