import { ticker } from "@/lib/site";

export default function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="overflow-hidden border-y border-night bg-flame py-4 text-paper" aria-label="What's on the pit">
      <div className="marquee-track flex w-max">
        {items.map((item, i) => (
          <span key={i} aria-hidden={i >= ticker.length} className="flex items-center font-display text-3xl font-extrabold uppercase md:text-4xl">
            <span className="px-6">{item}</span>
            <span className="text-paper/55">✶</span>
          </span>
        ))}
      </div>
    </div>
  );
}
