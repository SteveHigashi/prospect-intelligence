import type { ReportCard as ReportCardType } from "@/lib/players";

const ATTRS = [
  { key: "skating",    label: "Skating"    },
  { key: "shot",       label: "Shot"       },
  { key: "hands",      label: "Hands"      },
  { key: "hockeyIQ",   label: "Hockey IQ"  },
  { key: "compete",    label: "Compete"    },
  { key: "size",       label: "Size"       },
  { key: "offense",    label: "Offense"    },
  { key: "defense",    label: "Defense"    },
  { key: "projection", label: "Projection" },
] as const;

function gradeStyle(grade: string): string {
  const g = grade.charAt(0).toUpperCase();
  if (g === "A") return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
  if (g === "B") return "bg-blue-500/15 text-blue-400 border-blue-500/30";
  if (g === "C") return "bg-amber-500/15 text-amber-400 border-amber-500/30";
  return "bg-red-500/15 text-red-400 border-red-500/30";
}

export default function ReportCard({ reportCard }: { reportCard: ReportCardType }) {
  const entries = ATTRS.filter(({ key }) => reportCard[key]);

  return (
    <section>
      <h2 className="text-xs font-bold tracking-widest uppercase text-zinc-500 mb-3">
        Report Card
      </h2>
      <div className="grid grid-cols-3 gap-2">
        {entries.map(({ key, label }) => {
          const grade = reportCard[key]!;
          return (
            <div
              key={key}
              className={`rounded-lg border p-3 text-center ${gradeStyle(grade)}`}
            >
              <div className="text-2xl font-black tracking-tight">{grade}</div>
              <div className="text-[10px] mt-1 font-semibold opacity-60 uppercase tracking-wider">
                {label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
