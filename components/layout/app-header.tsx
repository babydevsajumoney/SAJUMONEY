import Link from "next/link";
import { Gift, HelpCircle, Menu } from "lucide-react";
import { LogoMark } from "@/components/brand/logo-mark";

type AppHeaderProps = {
  rightLogin?: boolean;
  showPoints?: boolean;
  points?: number;
  secondaryPoints?: number;
};

export function AppHeader({
  rightLogin = false,
  showPoints = true,
  points = 0,
  secondaryPoints = 0,
}: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-3">
      <LogoMark />
      <div className="flex items-center gap-2">
        {rightLogin ? (
          <Link
            href="/"
            className="rounded-md bg-brand-yellow px-4 py-2 text-sm font-semibold text-neutral-900 shadow-sm"
          >
            로그인
          </Link>
        ) : (
          <>
            {showPoints && (
              <>
                <span className="flex items-center gap-1 text-sm font-semibold text-amber-600">
                  <span aria-hidden>🪙</span>
                  {points}
                </span>
                <span className="flex items-center gap-1 text-sm font-semibold text-pink-500">
                  <span aria-hidden>🐾</span>
                  {secondaryPoints}
                </span>
                <button
                  type="button"
                  className="rounded-full p-1.5 text-pink-500 hover:bg-pink-50"
                  aria-label="선물"
                >
                  <Gift className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </>
            )}
            <button
              type="button"
              className="rounded-full p-1.5 text-neutral-500 hover:bg-neutral-100"
              aria-label="도움말"
            >
              <HelpCircle className="h-6 w-6" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              className="rounded-full p-1.5 text-neutral-700 hover:bg-neutral-100"
              aria-label="메뉴"
            >
              <Menu className="h-6 w-6" strokeWidth={1.75} />
            </button>
          </>
        )}
      </div>
    </header>
  );
}
