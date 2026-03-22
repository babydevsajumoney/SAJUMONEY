import Link from "next/link";
import { ArrowLeft, Share2 } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { PillarGrid } from "@/components/saju/pillar-grid";

/** 6. 사주해설 객관적 지표 1 */
export default function Objective1Page() {
  return (
    <MobileShell>
      <div className="bg-brand-yellow/90">
        <AppHeader />
        <div className="px-4 pb-4">
          <Link
            href="/payment"
            className="inline-flex items-center gap-1 text-sm font-medium text-neutral-900"
          >
            <ArrowLeft className="h-5 w-5" />
            뒤로
          </Link>
          <h1 className="mt-3 text-lg font-bold">ㅅㅎㅇ님의 사주해설</h1>
          <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
            <Chip>1998년 03월 23일</Chip>
            <Chip>양력</Chip>
            <Chip>16:35</Chip>
            <Chip>여성</Chip>
            <Chip>본인</Chip>
          </div>
        </div>
      </div>

      <div className="px-0">
        <div className="bg-brand-green py-2.5 text-center text-sm font-semibold text-white">
          만세력
        </div>
        <div className="px-3 py-4">
          <PillarGrid variant="full" />
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 px-4 pb-28">
        <span className="rounded-full bg-brand-yellow px-4 py-2 text-xs font-semibold text-neutral-900 shadow">
          아래로 스크롤해주세요 ↓
        </span>
        <Link
          href="/analysis/objective-2"
          className="text-sm font-semibold text-brand-green underline underline-offset-4"
        >
          객관적 지표 2로 이동 →
        </Link>
      </div>

      <button
        type="button"
        className="fixed bottom-24 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-brand-pink text-white shadow-lg"
        aria-label="공유"
      >
        <Share2 className="h-5 w-5" />
      </button>
    </MobileShell>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-white/80 px-2.5 py-1 font-medium text-neutral-800 shadow-sm">
      {children}
    </span>
  );
}
