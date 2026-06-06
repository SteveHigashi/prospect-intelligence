"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

interface Player {
  slug: string;
  name: string;
  position: string | null;
  myRank: number | null;
}

const STORAGE_KEY = "pi_board_order";

export default function BoardClient({ initialPlayers }: { initialPlayers: Player[] }) {
  const [players, setPlayers] = useState<Player[]>([]);
  const [unranked, setUnranked] = useState<Player[]>([]);
  const dragItem = useRef<{ list: "ranked" | "unranked"; index: number } | null>(null);
  const dragOver = useRef<{ list: "ranked" | "unranked"; index: number } | null>(null);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const order: string[] = JSON.parse(saved);
        const bySlug = Object.fromEntries(initialPlayers.map((p) => [p.slug, p]));
        const ranked = order.map((s) => bySlug[s]).filter(Boolean);
        const rankedSlugs = new Set(order);
        const rest = initialPlayers.filter((p) => !rankedSlugs.has(p.slug));
        setPlayers(ranked);
        setUnranked(rest);
        return;
      } catch {}
    }
    // Default: players with my_rank go to ranked list sorted; rest to unranked
    const withRank = [...initialPlayers]
      .filter((p) => p.myRank != null)
      .sort((a, b) => (a.myRank ?? 999) - (b.myRank ?? 999));
    const without = initialPlayers.filter((p) => p.myRank == null);
    setPlayers(withRank);
    setUnranked(without);
  }, [initialPlayers]);

  const save = (ranked: Player[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ranked.map((p) => p.slug)));
  };

  const handleDragStart = (list: "ranked" | "unranked", index: number) => {
    dragItem.current = { list, index };
  };

  const handleDragEnter = (list: "ranked" | "unranked", index: number) => {
    dragOver.current = { list, index };
  };

  const handleDrop = () => {
    const from = dragItem.current;
    const to = dragOver.current;
    if (!from || !to) return;

    const rankedCopy = [...players];
    const unrankedCopy = [...unranked];

    // Pick up the dragged item
    const sourceList = from.list === "ranked" ? rankedCopy : unrankedCopy;
    const [item] = sourceList.splice(from.index, 1);

    // Insert into target list
    const targetList = to.list === "ranked" ? rankedCopy : unrankedCopy;
    targetList.splice(to.index, 0, item);

    setPlayers(rankedCopy);
    setUnranked(unrankedCopy);
    save(rankedCopy);
    dragItem.current = null;
    dragOver.current = null;
  };

  const reset = () => {
    localStorage.removeItem(STORAGE_KEY);
    const withRank = [...initialPlayers]
      .filter((p) => p.myRank != null)
      .sort((a, b) => (a.myRank ?? 999) - (b.myRank ?? 999));
    const without = initialPlayers.filter((p) => p.myRank == null);
    setPlayers(withRank);
    setUnranked(without);
  };

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-10">
        <div className="flex items-center justify-between mb-2">
          <Link href="/" className="text-xs font-semibold tracking-widest uppercase text-zinc-600 hover:text-zinc-400 transition-colors">
            ← All Players
          </Link>
          <button onClick={reset} className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
            Reset to default
          </button>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">My Draft Board</h1>
        <p className="text-zinc-400 text-sm">
          Drag players to build your own 2026 ranking. Your board is saved locally in your browser.
        </p>
      </header>

      <section className="mb-10">
        <h2 className="text-xs font-bold tracking-widest uppercase text-zinc-500 mb-4">
          Ranked — {players.length} players
        </h2>
        <div className="rounded-lg border border-zinc-800 overflow-hidden">
          {players.length === 0 && (
            <p className="px-4 py-6 text-zinc-600 text-sm text-center">
              Drag players here from the pool below.
            </p>
          )}
          {players.map((p, i) => (
            <div
              key={p.slug}
              draggable
              onDragStart={() => handleDragStart("ranked", i)}
              onDragEnter={() => handleDragEnter("ranked", i)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="flex items-center gap-4 px-4 py-3 bg-zinc-900/40 border-t border-zinc-800/60 first:border-t-0 cursor-grab active:cursor-grabbing hover:bg-zinc-800/40 transition-colors"
            >
              <span className="text-zinc-600 text-sm font-bold tabular-nums w-6 text-right shrink-0">
                {i + 1}
              </span>
              <span className="text-zinc-400 text-xs font-semibold w-6 shrink-0">
                {p.position ?? "—"}
              </span>
              <Link href={`/players/${p.slug}`} className="text-white hover:text-blue-400 transition-colors flex-1 text-sm font-medium">
                {p.name}
              </Link>
              <span className="text-zinc-600 text-xs">⠿</span>
            </div>
          ))}
        </div>
      </section>

      {unranked.length > 0 && (
        <section>
          <h2 className="text-xs font-bold tracking-widest uppercase text-zinc-500 mb-4">
            Not yet ranked — {unranked.length} players
          </h2>
          <div className="rounded-lg border border-zinc-800 overflow-hidden">
            {unranked.map((p, i) => (
              <div
                key={p.slug}
                draggable
                onDragStart={() => handleDragStart("unranked", i)}
                onDragEnter={() => handleDragEnter("unranked", i)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                className="flex items-center gap-4 px-4 py-3 bg-zinc-900/20 border-t border-zinc-800/60 first:border-t-0 cursor-grab active:cursor-grabbing hover:bg-zinc-800/30 transition-colors"
              >
                <span className="text-zinc-600 text-xs font-semibold w-6 shrink-0">
                  {p.position ?? "—"}
                </span>
                <Link href={`/players/${p.slug}`} className="text-zinc-400 hover:text-blue-400 transition-colors flex-1 text-sm">
                  {p.name}
                </Link>
                <span className="text-zinc-600 text-xs">⠿</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
