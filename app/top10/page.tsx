import { getAllPlayers } from "@/lib/players";
import Top10Client from "./Top10Client";

export default function Top10Page() {
  const players = getAllPlayers().map((p) => ({
    slug: p.slug,
    name: p.name,
    position: p.position ?? null,
    myRank: p.myRank ?? null,
  }));
  return <Top10Client initialPlayers={players} />;
}
