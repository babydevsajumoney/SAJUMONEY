"use client";

import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const items = [
  {
    id: "1",
    icon: "🌿",
    title:
      "초록색 덩굴에 칭칭 감긴 텃밭, '불'이 들어와야 숨통이 트인다!",
  },
  {
    id: "2",
    icon: "🔴",
    title: "직관력 탑재한 프로 예민러, '기사(己巳) 일주'의 반전 매력",
  },
  {
    id: "3",
    icon: "⚔️",
    title: "생각만 하다가 밤새우는 '프로 걱정러', 이제 그만 좀 볶아대세요!",
  },
  {
    id: "4",
    icon: "💗",
    title: "그 누구보다 치열하게 살아온 당신, 존재만으로도 빛나는 보석",
  },
  {
    id: "5",
    icon: "😊",
    title: "겉은 말랑한 찹쌀떡, 속은 불타는 캡사이신! 반전 매력의 소유자",
  },
  {
    id: "6",
    icon: "💼",
    title: "평범한 사무직은 NO! 사람 살리거나 뜯어고치는 '전문직'이 답이다",
  },
];

/** 8. 사주 본해설 목록 */
export function CommentaryList() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ul className="divide-y divide-neutral-100">
      {items.map((row) => {
        const isOpen = open === row.id;
        return (
          <li key={row.id}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : row.id)}
              className="flex w-full items-start gap-3 px-4 py-4 text-left"
            >
              <span className="text-xl" aria-hidden>
                {row.icon}
              </span>
              <span className="flex-1 text-sm font-medium leading-snug text-neutral-900">
                {row.title}
              </span>
              {isOpen ? (
                <ChevronUp className="h-5 w-5 shrink-0 text-neutral-400" />
              ) : (
                <ChevronDown className="h-5 w-5 shrink-0 text-neutral-400" />
              )}
            </button>
            {isOpen && (
              <div className="border-t border-neutral-50 bg-neutral-50/80 px-4 pb-4 pl-14 text-sm text-neutral-600">
                <p className="pt-2">
                  목업 요약입니다. 전체 해설은{" "}
                  <Link href="/analysis/commentary/expanded" className="font-semibold text-brand-green underline">
                    확장 화면
                  </Link>
                  에서 확인하세요.
                </p>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
