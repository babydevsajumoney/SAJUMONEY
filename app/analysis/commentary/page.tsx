import Link from "next/link";
import { Share2 } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { CommentaryList } from "@/components/analysis/commentary-list";

/** 8. 사주 본해설 목록 */
export default function CommentaryListPage() {
  return (
    <MobileShell>
      <AppHeader />
      <CommentaryList />

      <Link
        href="/analysis/commentary/expanded"
        className="fixed bottom-24 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-brand-pink text-white shadow-lg"
        aria-label="공유"
      >
        <Share2 className="h-5 w-5" />
      </Link>
    </MobileShell>
  );
}
