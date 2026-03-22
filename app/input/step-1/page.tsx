import Link from "next/link";
import { CheckCircle2, X } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { MobileShell } from "@/components/layout/mobile-shell";

export default function InputStep1Page() {
  return (
    <MobileShell>
      <AppHeader />
      <div className="flex items-center justify-between bg-brand-green px-4 py-3 text-white">
        <span className="text-base font-semibold">새로운 사주 추가</span>
        <Link href="/" className="rounded-full p-1 hover:bg-white/10" aria-label="닫기">
          <X className="h-6 w-6" />
        </Link>
      </div>

      <div className="space-y-5 px-4 py-6">
        <Field
          label="이름"
          right={<CheckCircle2 className="h-5 w-5 text-brand-green" />}
        >
          <input
            name="name"
            defaultValue="ㅅㄱㄱ"
            className="w-full rounded-lg border border-neutral-200 px-3 py-2.5 text-base outline-none ring-brand-green focus:ring-2"
          />
        </Field>

        <Field
          label="관계"
          right={<CheckCircle2 className="h-5 w-5 text-brand-green" />}
        >
          <select
            name="relation"
            defaultValue="self"
            className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-base outline-none ring-brand-green focus:ring-2"
          >
            <option value="self">본인</option>
            <option value="friend">친구</option>
            <option value="family">가족</option>
          </select>
        </Field>

        <Field
          label="생년월일"
          right={<CheckCircle2 className="h-5 w-5 text-brand-green" />}
        >
          <input
            name="birth"
            type="date"
            defaultValue="1998-09-02"
            className="w-full rounded-lg border border-neutral-200 px-3 py-2.5 text-base outline-none ring-brand-green focus:ring-2"
          />
        </Field>

        <div>
          <p className="mb-2 text-sm font-medium text-neutral-800">태어난 시간을 아시나요?</p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="knowTime" value="yes" defaultChecked className="accent-brand-green" />
              예
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="knowTime" value="no" className="accent-brand-green" />
              아니오
            </label>
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-neutral-800">정확한 시간을 아시나요?</p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="exact" value="yes" defaultChecked className="accent-brand-green" />
              예
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="exact" value="no" className="accent-brand-green" />
              아니오
            </label>
          </div>
        </div>

        <Field label="시간" right={<CheckCircle2 className="h-5 w-5 text-brand-green" />}>
          <input
            name="time"
            type="time"
            defaultValue="16:35"
            className="w-full rounded-lg border border-neutral-200 px-3 py-2.5 text-base outline-none ring-brand-green focus:ring-2"
          />
          <p className="mt-1 text-sm text-brand-green">✓ 오후 4시 35분 (낮)</p>
        </Field>

        <Link
          href="/input/step-2"
          className="mt-4 block w-full rounded-xl bg-brand-yellow py-4 text-center text-base font-bold text-neutral-900 shadow"
        >
          다음
        </Link>
      </div>
    </MobileShell>
  );
}

function Field({
  label,
  children,
  right,
}: {
  label: string;
  children: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="text-sm font-medium text-neutral-700">{label}</span>
        {right}
      </div>
      {children}
    </div>
  );
}
