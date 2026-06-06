import Link from "next/link";
import consensusData from "@/data/consensus_top32.json";

interface ConsensusEntry {
  consensusRank: number;
  name: string;
  slug: string;
  pos: string | null;
  avg: number;
  coverage: number;
  ranks: { tankathon?: number; upside?: number; cs_na?: number; cs_eu?: number };
  hasDossier: boolean;
}

const players = consensusData as ConsensusEntry[];

function RankCell({ rank }: { rank: number | undefined }) {
  if (rank == null) return <span className="text-zinc-700">—</span>;
  return <span className="tabular-nums text-zinc-400">#{rank}</span>;
}

export default function RankingsPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <header className="mb-10">
        <Link href="/" className="text-xs font-semibold tracking-widest uppercase text-zinc-600 hover:text-zinc-400 transition-colors mb-6 inline-block">
          ← All Players
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">
          Consensus Top 32 — 2026 NHL Draft
        </h1>
        <p className="text-zinc-400 text-sm max-w-2xl">
          Averaged across{" "}
          <a href="https://www.nhl.com/news/2026-nhl-draft-central-scouting-final-rankings" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-zinc-300">NHL Central Scouting</a>
          ,{" "}
          <a href="https://www.tankathon.com/nhl/pick_order" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-zinc-300">Tankathon</a>
          , and{" "}
          <a href="https://upsidehockey.com/draft" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-zinc-300">Upside Hockey</a>
          . Players ranked in more sources carry more weight in the consensus.
          Click any player with a dossier to read the full analysis.
        </p>
      </header>

      <div className="rounded-lg border border-zinc-800 overflow-hidden">
        {/* Header row */}
        <div className="grid grid-cols-[3rem_1fr_3rem_4rem_4rem_4rem_4rem] gap-0 px-4 py-2 bg-zinc-900 border-b border-zinc-800">
          <span className="text-xs font-bold tracking-widest uppercase text-zinc-600">#</span>
          <span className="text-xs font-bold tracking-widest uppercase text-zinc-600">Player</span>
          <span className="text-xs font-bold tracking-widest uppercase text-zinc-600 text-center">Pos</span>
          <span className="text-xs font-bold tracking-widest uppercase text-zinc-600 text-right">CS</span>
          <span className="text-xs font-bold tracking-widest uppercase text-zinc-600 text-right">Tank.</span>
          <span className="text-xs font-bold tracking-widest uppercase text-zinc-600 text-right">Upside</span>
          <span className="text-xs font-bold tracking-widest uppercase text-zinc-600 text-right">CS-EU</span>
        </div>

        {players.map((p, i) => (
          <div
            key={p.slug}
            className={`grid grid-cols-[3rem_1fr_3rem_4rem_4rem_4rem_4rem] gap-0 px-4 py-3 items-center ${
              i > 0 ? "border-t border-zinc-800/60" : ""
            } ${i < 3 ? "bg-zinc-900/60" : "bg-zinc-900/20"} hover:bg-zinc-800/30 transition-colors`}
          >
            <span className={`text-sm font-bold tabular-nums ${
              p.consensusRank <= 3 ? "text-amber-400" :
              p.consensusRank <= 10 ? "text-blue-400" :
              p.consensusRank <= 32 ? "text-zinc-400" : "text-zinc-600"
            }`}>
              {p.consensusRank}
            </span>

            <div className="flex items-center gap-2 min-w-0">
              {p.hasDossier ? (
                <Link href={`/players/${p.slug}`} className="text-white hover:text-blue-400 transition-colors text-sm font-medium truncate">
                  {p.name}
                </Link>
              ) : (
                <span className="text-zinc-400 text-sm truncate">{p.name}</span>
              )}
              {!p.hasDossier && (
                <span className="text-[10px] text-zinc-700 shrink-0">no dossier</span>
              )}
            </div>

            <span className="text-xs text-zinc-500 text-center">{p.pos ?? "—"}</span>
            <span className="text-sm text-right"><RankCell rank={p.ranks.cs_na} /></span>
            <span className="text-sm text-right"><RankCell rank={p.ranks.tankathon} /></span>
            <span className="text-sm text-right"><RankCell rank={p.ranks.upside} /></span>
            <span className="text-sm text-right"><RankCell rank={p.ranks.cs_eu} /></span>
          </div>
        ))}
      </div>

      <p className="text-xs text-zinc-700 mt-4">
        Consensus rank is computed by averaging available source rankings. A dash means the player was not ranked by that source.
      </p>
    </main>
  );
}
