import type { StatLine } from "@/lib/players";

export default function StatsTable({ stats }: { stats: StatLine[] }) {
  return (
    <section className="mb-10">
      <h2 className="text-xs font-bold tracking-widest uppercase text-zinc-500 mb-3">
        Statistics
      </h2>
      <div className="overflow-x-auto rounded-lg border border-zinc-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-zinc-900 border-b border-zinc-800">
              <th className="text-left px-4 py-2.5 text-zinc-400 font-semibold">Season</th>
              <th className="text-left px-4 py-2.5 text-zinc-400 font-semibold">Team</th>
              <th className="text-left px-4 py-2.5 text-zinc-400 font-semibold">Lge</th>
              <th className="text-center px-3 py-2.5 text-zinc-400 font-semibold">GP</th>
              <th className="text-center px-3 py-2.5 text-zinc-400 font-semibold">G</th>
              <th className="text-center px-3 py-2.5 text-zinc-400 font-semibold">A</th>
              <th className="text-center px-3 py-2.5 text-zinc-400 font-semibold">PTS</th>
              <th className="text-center px-3 py-2.5 text-zinc-400 font-semibold">PPG</th>
              <th className="text-center px-3 py-2.5 text-zinc-400 font-semibold">PIM</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((s, i) => {
              const isLatest = i === stats.length - 1;
              const ppg = s.gp > 0 ? (s.pts / s.gp).toFixed(2) : "—";
              return (
                <tr
                  key={s.season}
                  className={`border-b border-zinc-800/50 last:border-0 ${
                    isLatest ? "bg-zinc-900/60" : "bg-zinc-950"
                  }`}
                >
                  <td className="px-4 py-3 font-medium text-white">{s.season}</td>
                  <td className="px-4 py-3 text-zinc-300">{s.team}</td>
                  <td className="px-4 py-3 text-zinc-400">{s.league}</td>
                  <td className="px-3 py-3 text-center text-zinc-300">{s.gp}</td>
                  <td className="px-3 py-3 text-center font-semibold text-white">{s.g}</td>
                  <td className="px-3 py-3 text-center text-zinc-300">{s.a}</td>
                  <td className="px-3 py-3 text-center font-bold text-white">{s.pts}</td>
                  <td
                    className={`px-3 py-3 text-center font-semibold ${
                      isLatest ? "text-blue-400" : "text-zinc-400"
                    }`}
                  >
                    {ppg}
                  </td>
                  <td className="px-3 py-3 text-center text-zinc-400">
                    {s.pim ?? "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
