import Link from "next/link";
import { Share2 } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { PillarGrid } from "@/components/saju/pillar-grid";

/** 7. 사주해설 객관적 지표 2 */
export default function Objective2Page() {
  return (
    <MobileShell>
      <AppHeader />
      <div className="px-3 py-3">
        <PillarGrid variant="full" />
        <div className="mt-4 space-y-1 text-[10px] leading-relaxed text-neutral-600">
          <p>역마살 · 망신살 · 년살 · 지살</p>
          <p>사신육합→수 · 인사해 · 사신파 · 인사삼형 · 사신육형</p>
        </div>
      </div>

      <div className="relative px-0">
        <div className="bg-brand-green py-2.5 pl-4 pr-14 text-sm font-semibold text-white">
          사주해설
        </div>
        <button
          type="button"
          className="absolute right-3 top-1 flex h-10 w-10 items-center justify-center rounded-full bg-brand-pink text-white shadow"
          aria-label="공유"
        >
          <Share2 className="h-5 w-5" />
        </button>
      </div>

      <p className="px-4 py-3 text-center text-sm text-neutral-600">
        각 제목을 클릭하면 해설이 펼쳐져요
      </p>

      <div className="px-4 pb-8">
        <Link
          href="/analysis/commentary"
          className="flex w-full justify-center rounded-xl bg-brand-yellow py-4 text-center font-bold text-neutral-900 shadow"
        >
          본해설 목록으로
        </Link>
      </div>
    </MobileShell>
  );
}
