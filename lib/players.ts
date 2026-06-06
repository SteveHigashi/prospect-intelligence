import fs from "fs";
import path from "path";
import matter from "gray-matter";

const DATA_DIR = path.join(process.cwd(), "data/players");

export interface StatLine {
  season: string;
  team: string;
  league: string;
  gp: number;
  g: number;
  a: number;
  pts: number;
  pim?: number;
  plusMinus?: number;
}

export interface ReportCard {
  skating?: string;
  shot?: string;
  hands?: string;
  hockeyIQ?: string;
  compete?: string;
  size?: string;
  offense?: string;
  defense?: string;
  projection?: string;
}

export interface Rankings {
  cs_na?: number | null;
  cs_eu?: number | null;
  tankathon?: number | null;
  upside?: number | null;
  my_rank?: number | null;
}

export interface PlayerMeta {
  slug: string;
  name: string;
  position?: string;
  shoots?: string;
  born?: string;
  birthplace?: string;
  height?: string;
  weight?: number;
  team?: string;
  league?: string;
  draftYear?: number;
  myRank?: number | null;
  hasDossier: boolean;
}

export interface PlayerDossier extends PlayerMeta {
  content: string;
  reportCard?: ReportCard;
  stats?: StatLine[];
  rankings?: Rankings;
  threadUrl?: string;
}

export function getAllPlayers(): PlayerMeta[] {
  if (!fs.existsSync(DATA_DIR)) return [];

  return fs
    .readdirSync(DATA_DIR)
    .filter((dir) => {
      const full = path.join(DATA_DIR, dir);
      return fs.statSync(full).isDirectory();
    })
    .map((slug) => {
      const dossierPath = path.join(DATA_DIR, slug, "dossier.md");
      const hasDossier = fs.existsSync(dossierPath);
      if (!hasDossier) return { slug, name: slugToName(slug), hasDossier };
      const raw = fs.readFileSync(dossierPath, "utf-8");
      const { data } = matter(raw);
      return {
        slug,
        name: data.name || slugToName(slug),
        position: data.position,
        draftYear: data.draftYear,
        myRank: data.rankings?.my_rank ?? null,
        hasDossier: true,
      };
    })
    .filter((p) => p.hasDossier)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getPlayer(slug: string): PlayerDossier | null {
  const dossierPath = path.join(DATA_DIR, slug, "dossier.md");
  if (!fs.existsSync(dossierPath)) return null;

  const raw = fs.readFileSync(dossierPath, "utf-8");
  const { data, content } = matter(raw);

  return {
    slug,
    name: data.name || slugToName(slug),
    hasDossier: true,
    content,
    position: data.position,
    shoots: data.shoots,
    born: data.born,
    birthplace: data.birthplace,
    height: data.height,
    weight: data.weight,
    team: data.team,
    league: data.league,
    draftYear: data.draftYear,
    reportCard: data.reportCard,
    stats: data.stats,
    rankings: data.rankings,
    threadUrl: data.threadUrl,
  };
}

function slugToName(slug: string): string {
  const cleaned = slug
    .replace(/^(lw|rw|c|d|f|g|w|wc|ld|rd)-/, "")
    .split("-")
    .slice(0, 3)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return cleaned;
}
