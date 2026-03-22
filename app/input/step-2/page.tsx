import Link from "next/link";
import { MobileShell } from "@/components/layout/mobile-shell";
import { AppHeader } from "@/components/layout/app-header";
import { PillarGrid } from "@/components/saju/pillar-grid";

export default function InputStep2Page() {
  return (
    <MobileShell>
      <AppHeader />
      <div className="px-4 py-3">
        <div className="rounded-xl bg-neutral-100 px-3 py-3 text-sm">
          <p className="font-medium text-neutral-900">오후 4시 35분 (낮)</p>
          <p className="mt-1 text-xs text-neutral-500">
            자동으로 진태양시 -30분 보정됩니다.
          </p>
        </div>

        <div className="mt-6">
          <p className="mb-2 text-sm font-medium">달력 종류</p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="cal" defaultChecked className="accent-brand-green" />
              양력
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="cal" className="accent-brand-green" />
              음력
            </label>
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-2 text-sm font-medium">성별</p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="gender" defaultChecked className="accent-brand-green" />
              여자
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="gender" className="accent-brand-green" />
              남자
            </label>
          </div>
        </div>

        <div className="mt-8">
          <p className="mb-3 text-center text-sm font-semibold text-neutral-800">
            🔮 만세력 미리보기 🔮
          </p>
          <PillarGrid variant="preview" />
        </div>

        <div className="mt-8 flex gap-3">
          <Link
            href="/input/step-1"
            className="flex-1 rounded-xl bg-neutral-200 py-4 text-center font-semibold text-neutral-800"
          >
            취소
          </Link>
          <Link
            href="/confirm"
            className="flex-1 rounded-xl bg-brand-yellow py-4 text-center font-bold text-neutral-900 shadow"
          >
            저장하기
          </Link>
        </div>
      </div>
    </MobileShell>
  );
}
