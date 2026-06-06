import type { PlayerDossier } from "@/lib/players";

const POSITION_COLORS: Record<string, string> = {
  LW: "bg-blue-900 text-blue-300 border-blue-700",
  RW: "bg-blue-900 text-blue-300 border-blue-700",
  C: "bg-violet-900 text-violet-300 border-violet-700",
  D: "bg-emerald-900 text-emerald-300 border-emerald-700",
  LD: "bg-emerald-900 text-emerald-300 border-emerald-700",
  RD: "bg-emerald-900 text-emerald-300 border-emerald-700",
  G: "bg-amber-900 text-amber-300 border-amber-700",
};

export default function PlayerHeader({ player }: { player: PlayerDossier }) {
  const posColor =
    POSITION_COLORS[player.position?.toUpperCase() ?? ""] ??
    "bg-zinc-800 text-zinc-300 border-zinc-600";

  const latestStat = player.stats?.[player.stats.length - 1];

  return (
    <div className="border-b border-zinc-800 pb-8 mb-8">
      {/* Name + position */}
      <div className="flex items-start gap-4 mb-4">
        {player.position && (
          <span
            className={`mt-1.5 px-2.5 py-0.5 rounded border text-xs font-bold tracking-widest uppercase shrink-0 ${posColor}`}
          >
            {player.position}
          </span>
        )}
        <h1 className="text-4xl font-black tracking-tight text-white leading-none">
          {player.name}
        </h1>
      </div>

      {/* Bio pills */}
      <div className="flex flex-wrap gap-2 text-sm mb-6">
        {player.shoots && (
          <Pill label="Shoots" value={player.shoots} />
        )}
        {player.born && (
          <Pill label="Born" value={player.born} />
        )}
        {player.birthplace && (
          <Pill label="From" value={player.birthplace} />
        )}
        {player.height && player.weight && (
          <Pill label="Size" value={`${player.height} / ${player.weight} lbs`} />
        )}
        {player.team && player.league && (
          <Pill label="Club" value={`${player.team} · ${player.league}`} />
        )}
        {player.draftYear && (
          <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold">
            {player.draftYear} Draft
          </span>
        )}
      </div>

      {/* Quick stat bar — most recent season */}
      {latestStat && (
        <div className="grid grid-cols-4 gap-px bg-zinc-800 rounded-lg overflow-hidden border border-zinc-800">
          <StatBox label="GP" value={latestStat.gp} />
          <StatBox label="G" value={latestStat.g} highlight />
          <StatBox label="A" value={latestStat.a} />
          <StatBox
            label="PTS"
            value={latestStat.pts}
            sub={`${(latestStat.pts / latestStat.gp).toFixed(2)} PPG`}
            highlight
          />
        </div>
      )}
    </div>
  );
}

function Pill({ label, value }: { label: string; value: string }) {
  return (
    <span className="px-3 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs">
      <span className="text-zinc-500 mr-1">{label}</span>
      {value}
    </span>
  );
}

function StatBox({
  label,
  value,
  sub,
  highlight,
}: {
  label: string;
  value: number;
  sub?: string;
  highlight?: boolean;
}) {
  return (
    <div className={`px-4 py-3 text-center ${highlight ? "bg-zinc-900" : "bg-zinc-950"}`}>
      <div className={`text-2xl font-black ${highlight ? "text-white" : "text-zinc-200"}`}>
        {value}
      </div>
      <div className="text-xs text-zinc-500 font-medium uppercase tracking-wider mt-0.5">
        {label}
      </div>
      {sub && <div className="text-xs text-zinc-500 mt-0.5">{sub}</div>}
    </div>
  );
}
