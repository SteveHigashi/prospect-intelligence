"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

interface Player {
  slug: string;
  name: string;
  position: string | null;
  myRank: number | null;
}

const STORAGE_KEY = "pi_top10_order";
const MAX = 10;

export default function Top10Client({ initialPlayers }: { initialPlayers: Player[] }) {
  const [picks, setPicks] = useState<(Player | null)[]>(Array(MAX).fill(null));
  const [pool, setPool] = useState<Player[]>([]);
  const [copied, setCopied] = useState(false);
  const dragFrom = useRef<{ list: "picks" | "pool"; index: number } | null>(null);
  const dragTo   = useRef<{ list: "picks" | "pool"; index: number } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const slots: (Player | null)[] = Array(MAX).fill(null);
    const bySlug = Object.fromEntries(initialPlayers.map((p) => [p.slug, p]));

    if (saved) {
      try {
        const order: (string | null)[] = JSON.parse(saved);
        order.slice(0, MAX).forEach((slug, i) => {
          if (slug && bySlug[slug]) slots[i] = bySlug[slug];
        });
      } catch {}
    }
    const ranked = new Set(slots.filter(Boolean).map((p) => p!.slug));
    setPicks(slots);
    setPool(initialPlayers.filter((p) => !ranked.has(p.slug)));
  }, [initialPlayers]);

  const save = (slots: (Player | null)[]) =>
    localStorage.setItem(STORAGE_KEY, JSON.stringify(slots.map((p) => p?.slug ?? null)));

  const handleDragStart = (list: "picks" | "pool", index: number) => {
    dragFrom.current = { list, index };
  };
  const handleDragEnter = (list: "picks" | "pool", index: number) => {
    dragTo.current = { list, index };
  };
  const handleDrop = () => {
    const from = dragFrom.current;
    const to   = dragTo.current;
    if (!from || !to) return;

    const newPicks = [...picks];
    const newPool  = [...pool];

    let item: Player | null = null;
    if (from.list === "picks") {
      item = newPicks[from.index];
      newPicks[from.index] = null;
    } else {
      [item] = newPool.splice(from.index, 1);
    }

    if (to.list === "picks") {
      const displaced = newPicks[to.index];
      newPicks[to.index] = item;
      if (displaced) newPool.unshift(displaced);
    } else {
      if (item) newPool.splice(to.index, 0, item);
    }

    setPicks(newPicks);
    setPool(newPool);
    save(newPicks);
    dragFrom.current = null;
    dragTo.current   = null;
  };

  const remove = (i: number) => {
    const p = picks[i];
    if (!p) return;
    const newPicks = [...picks];
    newPicks[i] = null;
    const newPool = [p, ...pool];
    setPicks(newPicks);
    setPool(newPool);
    save(newPicks);
  };

  const reset = () => {
    const slots: (Player | null)[] = Array(MAX).fill(null);
    setPicks(slots);
    setPool(initialPlayers);
    localStorage.removeItem(STORAGE_KEY);
  };

  const share = () => {
    const lines = picks
      .map((p, i) => p ? `${i + 1}. ${p.name} (${p.position ?? "?"})` : `${i + 1}. —`)
      .join("\n");
    const text = `My 2026 NHL Draft Top 10\n\n${lines}\n\nProspect Intelligence`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const filledCount = picks.filter(Boolean).length;

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-10">
        <div className="flex items-center justify-between mb-2">
          <Link href="/" className="text-xs font-semibold tracking-widest uppercase text-zinc-600 hover:text-zinc-400 transition-colors">
            ← All Players
          </Link>
          <div className="flex items-center gap-4">
            <button onClick={share} className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">
              {copied ? "Copied!" : "Copy as text"}
            </button>
            <button onClick={reset} className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
              Reset
            </button>
          </div>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">My Top 10</h1>
        <p className="text-zinc-400 text-sm">
          Drag any prospect into one of the ten slots to build your personal top 10 for the 2026 draft.
          Your picks are saved in your browser and can be copied as text to share anywhere.
        </p>
      </header>

      {/* 10 fixed slots */}
      <section className="mb-10">
        <div className="rounded-lg border border-zinc-800 overflow-hidden">
          {picks.map((p, i) => (
            <div
              key={i}
              draggable={!!p}
              onDragStart={() => p && handleDragStart("picks", i)}
              onDragEnter={() => handleDragEnter("picks", i)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className={`flex items-center gap-4 px-4 py-3 ${i > 0 ? "border-t border-zinc-800/60" : ""} ${
                p ? "bg-zinc-900/60 cursor-grab active:cursor-grabbing" : "bg-zinc-900/20"
              } hover:bg-zinc-800/30 transition-colors`}
            >
              <span className={`text-sm font-bold tabular-nums w-6 text-right shrink-0 ${
                i < 3 ? "text-amber-400" : i < 10 ? "text-blue-400" : "text-zinc-600"
              }`}>
                {i + 1}
              </span>

              {p ? (
                <>
                  <span className="text-zinc-500 text-xs font-semibold w-6 shrink-0">{p.position ?? "—"}</span>
                  <Link href={`/players/${p.slug}`} className="text-white hover:text-blue-400 transition-colors flex-1 text-sm font-medium">
                    {p.name}
                  </Link>
                  <button onClick={() => remove(i)} className="text-zinc-700 hover:text-zinc-400 transition-colors text-xs px-1">
                    ✕
                  </button>
                </>
              ) : (
                <span className="text-zinc-700 text-sm flex-1">Drag a prospect here</span>
              )}
            </div>
          ))}
        </div>
        <p className="text-xs text-zinc-700 mt-2">{filledCount} / 10 picks made</p>
      </section>

      {/* Player pool */}
      <section>
        <h2 className="text-xs font-bold tracking-widest uppercase text-zinc-500 mb-4">
          Available Prospects — {pool.length} players
        </h2>
        <div className="rounded-lg border border-zinc-800 overflow-hidden">
          {pool.map((p, i) => (
            <div
              key={p.slug}
              draggable
              onDragStart={() => handleDragStart("pool", i)}
              onDragEnter={() => handleDragEnter("pool", i)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className={`flex items-center gap-4 px-4 py-3 bg-zinc-900/20 ${
                i > 0 ? "border-t border-zinc-800/60" : ""
              } cursor-grab active:cursor-grabbing hover:bg-zinc-800/30 transition-colors`}
            >
              <span className="text-zinc-600 text-xs font-semibold w-6 shrink-0">{p.position ?? "—"}</span>
              <Link href={`/players/${p.slug}`} className="text-zinc-400 hover:text-blue-400 transition-colors flex-1 text-sm">
                {p.name}
              </Link>
              <span className="text-zinc-600 text-xs">⠿</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
