import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPlayers, getPlayer } from "@/lib/players";
import PlayerHeader from "@/components/PlayerHeader";
import ReportCard from "@/components/ReportCard";
import StatsTable from "@/components/StatsTable";
import RankingsTable from "@/components/RankingsTable";

export async function generateStaticParams() {
  return getAllPlayers().map((p) => ({ slug: p.slug }));
}

export default async function PlayerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const player = getPlayer(slug);
  if (!player) notFound();

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <Link
        href="/"
        className="text-xs font-semibold tracking-widest uppercase text-zinc-600 hover:text-zinc-400 transition-colors mb-10 inline-block"
      >
        ← All Players
      </Link>

      <PlayerHeader player={player} />

      {(player.reportCard || player.rankings) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {player.reportCard && <ReportCard reportCard={player.reportCard} />}
          {player.rankings && <RankingsTable rankings={player.rankings} />}
        </div>
      )}

      {player.stats && player.stats.length > 0 && (
        <StatsTable stats={player.stats} />
      )}

      <article
        className="
          prose prose-invert prose-zinc max-w-none
          prose-h2:text-xs prose-h2:font-bold prose-h2:tracking-widest prose-h2:uppercase
          prose-h2:text-zinc-500 prose-h2:mt-12 prose-h2:mb-4 prose-h2:border-none prose-h2:pb-0
          prose-p:text-zinc-300 prose-p:leading-7 prose-p:text-[15px]
          prose-li:text-zinc-300
          prose-strong:text-white
          prose-hr:border-zinc-800
          prose-blockquote:border-zinc-700 prose-blockquote:text-zinc-400
        "
      >
        <MDXRemote source={player.content} />
      </article>

      {player.threadUrl && (
        <p className="mt-10 text-xs text-zinc-600">
          Community discussion sourced from{" "}
          <a href={player.threadUrl} target="_blank" rel="noopener noreferrer"
            className="hover:text-zinc-400 transition-colors underline underline-offset-2">
            HFBoards
          </a>
          .
        </p>
      )}
    </main>
  );
}
