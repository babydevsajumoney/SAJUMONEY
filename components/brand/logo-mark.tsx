import Link from "next/link";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-baseline gap-1 font-bold ${className}`}>
      <span className="rounded-md bg-brand-yellow px-1.5 text-lg text-neutral-900">990</span>
      <span className="text-sm text-neutral-900">사주머니</span>
    </Link>
  );
}
