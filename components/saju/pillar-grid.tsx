type Cell = {
  hanja: string;
  hangul: string;
  role: string;
  tone: "water" | "wood" | "fire" | "earth" | "metal";
};

const toneClass: Record<Cell["tone"], string> = {
  water: "bg-indigo-100 text-indigo-900 border-indigo-200",
  wood: "bg-emerald-100 text-emerald-900 border-emerald-200",
  fire: "bg-rose-100 text-rose-900 border-rose-200",
  earth: "bg-amber-100 text-amber-900 border-amber-200",
  metal: "bg-violet-100 text-violet-900 border-violet-200",
};

const pillars = ["시주", "일주", "월주", "연주"];

/** 와이어프레임 만세력 그리드 (목업 데이터) */
export function PillarGrid({ variant = "full" }: { variant?: "full" | "preview" }) {
  const stems: Cell[] = [
    { hanja: "壬", hangul: "임", role: "정재", tone: "water" },
    { hanja: "己", hangul: "기", role: "비견", tone: "earth" },
    { hanja: "乙", hangul: "을", role: "편관", tone: "wood" },
    { hanja: "戊", hangul: "무", role: "겁재", tone: "earth" },
  ];
  const branches: Cell[] = [
    { hanja: "申", hangul: "신", role: "상관", tone: "metal" },
    { hanja: "巳", hangul: "사", role: "정인", tone: "fire" },
    { hanja: "卯", hangul: "묘", role: "편관", tone: "wood" },
    { hanja: "寅", hangul: "인", role: "정관", tone: "wood" },
  ];

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-4 gap-1.5 text-center text-[10px] font-medium text-neutral-500">
        {pillars.map((p) => (
          <div key={p}>{p}</div>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {stems.map((c, i) => (
          <div
            key={`s-${i}`}
            className={`rounded-lg border px-1 py-2 ${toneClass[c.tone]}`}
          >
            <div className="text-lg font-bold">{c.hanja}</div>
            <div className="text-[11px] opacity-90">({c.hangul})</div>
            <div className="mt-1 text-[9px] font-medium text-neutral-700">{c.role}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {branches.map((c, i) => (
          <div
            key={`b-${i}`}
            className={`rounded-lg border px-1 py-2 ${toneClass[c.tone]}`}
          >
            <div className="text-lg font-bold">{c.hanja}</div>
            <div className="text-[11px] opacity-90">({c.hangul})</div>
            <div className="mt-1 text-[9px] font-medium text-neutral-700">{c.role}</div>
          </div>
        ))}
      </div>

      {variant === "full" && (
        <div className="mt-3 space-y-2 text-[10px] text-neutral-600">
          <div className="grid grid-cols-4 gap-1 border-t border-neutral-100 pt-2">
            <span className="col-span-4 text-neutral-400">지장간</span>
            {["무·임·경", "무·경·병", "갑·을", "무·병·갑"].map((t) => (
              <div key={t} className="text-center">
                {t}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-1">
            <span className="col-span-4 text-neutral-400">12운성</span>
            {["목욕", "제왕", "병", "사"].map((t) => (
              <div key={t} className="text-center">
                {t}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
