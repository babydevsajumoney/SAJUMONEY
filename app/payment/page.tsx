import Link from "next/link";
import { MobileShell } from "@/components/layout/mobile-shell";

/** 5. 결제화면(생략) — 츄르 확인 UI만 목업 */
export default function PaymentPage() {
  const owned = 0;
  const need = 1;
  const enough = owned >= need;

  return (
    <MobileShell showNav={false}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
        <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
          <h1 className="text-center text-lg font-bold">ㅅㄱㄱ님의 사주해설</h1>
          <p className="mt-1 text-center text-sm text-neutral-600">구입하시겠어요?</p>
          <p className="mt-2 text-center text-sm font-semibold text-brand-pink">
            {need}츄르가 사용됩니다
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-neutral-100 p-4 text-center">
            <div>
              <p className="text-xs text-neutral-500">보유 츄르</p>
              <p className="text-2xl font-bold text-brand-green">{owned}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">사용 츄르</p>
              <p className="text-2xl font-bold text-brand-pink">{need}</p>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-neutral-400">
            실제 PG 연동 전 · 결제 화면은 이후 스프린트에서 연결합니다.
          </p>

          <div className="mt-6 flex gap-3">
            <Link
              href="/confirm"
              className="flex-1 rounded-xl bg-neutral-200 py-3.5 text-center font-semibold text-neutral-800"
            >
              취소
            </Link>
            {enough ? (
              <Link
                href="/analysis/objective-1"
                className="flex-1 rounded-xl bg-brand-yellow py-3.5 text-center font-bold text-neutral-900 shadow"
              >
                확인
              </Link>
            ) : (
              <Link
                href="/points"
                className="flex-1 rounded-xl bg-brand-yellow py-3.5 text-center font-bold text-neutral-900 shadow"
              >
                츄르 사러가기
              </Link>
            )}
          </div>

          <Link
            href="/analysis/objective-1"
            className="mt-4 block text-center text-sm font-medium text-brand-green underline"
          >
            건너뛰고 해설 미리보기 (개발용)
          </Link>
        </div>
      </div>
    </MobileShell>
  );
}
