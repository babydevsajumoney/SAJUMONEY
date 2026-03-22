import Link from "next/link";
import { MobileShell } from "@/components/layout/mobile-shell";

/** 4. 확인창 — 입력 요약 모달 스타일 */
export default function ConfirmPage() {
  return (
    <MobileShell showNav={false}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
        <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
          <h1 className="text-center text-lg font-bold text-neutral-900">
            입력하신 내용이 맞나요?
          </h1>
          <p className="mt-2 text-center text-sm text-neutral-500">
            한번 저장하면 수정이 어려워요! (´･ω･`)
          </p>

          <dl className="mt-6 space-y-3 text-sm">
            <Row label="이름" value="ㅅㄱㄱ" />
            <Row label="관계" value="친구" />
            <Row label="생년월일" value="1998-09-02 (양력)" />
            <Row label="태어난 시간" value="16:35" />
            <Row label="성별" value="여자" />
          </dl>

          <div className="mt-8 flex gap-3">
            <Link
              href="/input/step-2"
              className="flex-1 rounded-xl bg-neutral-200 py-3.5 text-center font-semibold text-neutral-900"
            >
              수정하기
            </Link>
            <Link
              href="/payment"
              className="flex-1 rounded-xl bg-brand-yellow py-3.5 text-center font-bold text-neutral-900 shadow"
            >
              맞습니다
            </Link>
          </div>
        </div>
      </div>
    </MobileShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-neutral-100 py-1">
      <dt className="text-neutral-500">{label}</dt>
      <dd className="font-semibold text-neutral-900">{value}</dd>
    </div>
  );
}
