import type { Rankings } from "@/lib/players";

const SOURCES: { key: keyof Rankings; label: string; href?: string }[] = [
  { key: "my_rank",   label: "Prospect Intelligence" },
  { key: "cs_na",     label: "NHL Central Scouting (NA)", href: "https://www.nhl.com/news/2026-nhl-draft-central-scouting-final-rankings" },
  { key: "cs_eu",     label: "NHL Central Scouting (EU)", href: "https://www.nhl.com/news/2026-nhl-draft-central-scouting-final-rankings" },
  { key: "tankathon", label: "Tankathon",                 href: "https://www.tankathon.com/nhl/pick_order" },
  { key: "upside",    label: "Upside Hockey",             href: "https://upsidehockey.com/draft" },
];

function RankChip({ rank, isOwn }: { rank: number | null | undefined; isOwn?: boolean }) {
  if (rank == null) {
    return <span className="text-zinc-600 text-sm font-semibold">NR</span>;
  }
  let cls = "bg-zinc-800 text-zinc-300 border-zinc-700";
  if (isOwn)          cls = "bg-amber-500/20 text-amber-400 border-amber-500/30";
  else if (rank <= 5) cls = "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
  else if (rank <= 10) cls = "bg-blue-500/20 text-blue-400 border-blue-500/30";
  else if (rank <= 32) cls = "bg-violet-500/20 text-violet-400 border-violet-500/30";
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded border text-sm font-bold tabular-nums ${cls}`}>
      #{rank}
    </span>
  );
}

export default function RankingsTable({ rankings }: { rankings: Rankings }) {
  const visible = SOURCES.filter(({ key }) => rankings[key] != null);
  if (!visible.length) return null;

  return (
    <section>
      <h2 className="text-xs font-bold tracking-widest uppercase text-zinc-500 mb-3">
        Rankings
      </h2>
      <div className="rounded-lg border border-zinc-800 overflow-hidden">
        {visible.map(({ key, label, href }, i) => (
          <div
            key={key}
            className={`flex items-center justify-between px-4 py-3 bg-zinc-900/40 ${
              i > 0 ? "border-t border-zinc-800/60" : ""
            }`}
          >
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer"
                className="text-sm text-zinc-300 hover:text-zinc-100 transition-colors">
                {label}
              </a>
            ) : (
              <span className="text-sm text-zinc-300 font-semibold">{label}</span>
            )}
            <RankChip rank={rankings[key]} isOwn={key === "my_rank"} />
          </div>
        ))}
      </div>
      <p className="text-xs text-zinc-600 mt-2">
        External rankings are third-party sources linked above and are not affiliated with this site.
      </p>
    </section>
  );
}
