import { getAllPlayers } from "@/lib/players";
import BoardClient from "./BoardClient";

export default function BoardPage() {
  const players = getAllPlayers().map((p) => ({
    slug: p.slug,
    name: p.name,
    position: p.position ?? null,
    myRank: p.myRank ?? null,
  }));

  return <BoardClient initialPlayers={players} />;
}
