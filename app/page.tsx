import Link from "next/link";
import { ChevronRight, Mail } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { MobileShell } from "@/components/layout/mobile-shell";

function AuthRow({
  href,
  bg,
  border,
  icon,
  label,
}: {
  href: string;
  bg: string;
  border?: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      className={`flex w-full items-center justify-between rounded-xl px-4 py-4 text-left font-semibold shadow-sm ${bg} ${border ?? ""}`}
    >
      <span className="flex items-center gap-3">
        {icon}
        {label}
      </span>
      <ChevronRight className="h-5 w-5 opacity-60" />
    </Link>
  );
}

export default function MainLoginPage() {
  return (
    <MobileShell>
      <AppHeader rightLogin />
      <section className="bg-amber-50/80 px-4 pb-8 pt-4">
        <p className="text-center text-sm font-semibold text-neutral-800">150만 유저 돌파</p>
        <div className="relative mt-4 flex flex-col items-center">
          <span className="absolute -left-2 top-6 text-2xl" aria-hidden>
            🎉
          </span>
          <span className="absolute -right-1 top-4 text-xl text-brand-yellow" aria-hidden>
            ✨
          </span>
          <div className="flex h-40 w-64 items-center justify-center rounded-[50%] bg-brand-yellow shadow-inner">
            <div className="text-center">
              <p className="text-5xl font-black text-white [text-shadow:_0_2px_0_#d4a017]">990</p>
              <p className="mt-2 text-sm font-semibold text-white/95">사주아이에 오신 걸 환영합니다</p>
            </div>
          </div>
          <p className="mt-4 text-sm font-medium text-neutral-700">오늘의 운세 매일 무료</p>
        </div>
      </section>

      <div className="space-y-3 px-4 pt-2">
        <AuthRow
          href="/input/step-1"
          bg="bg-[#FEE500] text-neutral-900"
          icon={<span className="text-xl">💬</span>}
          label="카카오로 시작하기"
        />
        <AuthRow
          href="/input/step-1"
          bg="bg-[#03C75A] text-white"
          icon={
            <span className="flex h-8 w-8 items-center justify-center rounded bg-white text-sm font-black text-[#03C75A]">
              N
            </span>
          }
          label="네이버로 시작하기"
        />
        <AuthRow
          href="/input/step-1"
          bg="bg-white text-neutral-800 border border-neutral-200"
          border="border border-neutral-200"
          icon={<span className="text-lg">G</span>}
          label="Google 계정으로 시작"
        />
        <AuthRow
          href="/input/step-1"
          bg="bg-white text-neutral-800"
          border="border border-neutral-200"
          icon={<Mail className="h-6 w-6 text-neutral-500" strokeWidth={1.75} />}
          label="이메일로 시작"
        />
      </div>
    </MobileShell>
  );
}
