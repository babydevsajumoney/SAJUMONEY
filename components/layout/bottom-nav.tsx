"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Archive, Home, MessageCircle, UserRoundPlus } from "lucide-react";

const items = [
  { href: "/", label: "홈", Icon: Home, match: (p: string) => p === "/" },
  {
    href: "/input/step-1",
    label: "사주추가",
    Icon: UserRoundPlus,
    match: (p: string) => p.startsWith("/input"),
  },
  {
    href: "/analysis/commentary",
    label: "무료운세",
    Icon: null,
    match: (p: string) =>
      p.startsWith("/analysis/commentary") || p.startsWith("/fortune"),
    fab: true as const,
  },
  {
    href: "/consult",
    label: "사주상담",
    Icon: MessageCircle,
    match: (p: string) => p.startsWith("/consult"),
  },
  {
    href: "/archive",
    label: "보관함",
    Icon: Archive,
    match: (p: string) => p.startsWith("/archive"),
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-neutral-100 bg-white shadow-nav"
      aria-label="하단 메뉴"
    >
      <div className="relative mx-auto flex max-w-md items-end justify-around px-2 pb-safe pt-2">
        {items.map(({ href, label, Icon, match, fab }) => {
          const active = match(pathname);
          if (fab) {
            return (
              <Link
                key={href}
                href={href}
                className="relative -mt-8 flex flex-col items-center"
              >
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 text-2xl shadow-lg ring-4 ring-white ${
                    active ? "ring-pink-200" : ""
                  }`}
                  aria-hidden
                >
                  🐱
                </span>
                <span className="mt-1 text-[10px] text-neutral-600">{label}</span>
              </Link>
            );
          }
          return (
            <Link
              key={href}
              href={href}
              className={`flex min-w-[56px] flex-col items-center gap-0.5 pb-2 ${
                active ? "text-pink-500" : "text-neutral-400"
              }`}
            >
              {Icon ? <Icon className="h-6 w-6" strokeWidth={active ? 2.25 : 1.75} /> : null}
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
