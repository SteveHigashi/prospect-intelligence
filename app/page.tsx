import Link from "next/link";
import { getAllPlayers } from "@/lib/players";

export default function Home() {
  const players = getAllPlayers();

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-12">
        <div className="mb-4">
          <h1 className="text-3xl font-bold tracking-tight text-white mb-4">
            Prospect Intelligence
          </h1>
          <div className="flex items-center gap-6 flex-wrap">
            <Link href="/rankings" className="text-sm text-zinc-400 hover:text-white transition-colors font-medium">
              Consensus Top 32
            </Link>
            <Link href="/board" className="text-sm text-zinc-400 hover:text-white transition-colors font-medium">
              My Board
            </Link>
            <Link href="/top10" className="text-sm text-zinc-400 hover:text-white transition-colors font-medium">
              My Top 10
            </Link>
            <Link href="/guide" className="text-sm text-zinc-400 hover:text-white transition-colors font-medium">
              Guide
            </Link>
          </div>
        </div>
        <p className="text-zinc-400 text-base">
          Deep scouting dossiers built from public forum discussion, external
          scouting, and statistical context.
        </p>
      </header>

      {players.length === 0 ? (
        <p className="text-zinc-500">No dossiers yet.</p>
      ) : (
        <ul className="divide-y divide-zinc-800">
          {players.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/players/${p.slug}`}
                className="flex items-center justify-between py-4 group"
              >
                <span className="text-white group-hover:text-blue-400 transition-colors font-medium">
                  {p.name}
                </span>
                <span className="text-zinc-500 text-sm">Dossier →</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
