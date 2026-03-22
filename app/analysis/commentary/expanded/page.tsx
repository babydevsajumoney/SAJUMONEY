import Link from "next/link";
import { ChevronUp, Share2, Sparkles } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { MobileShell } from "@/components/layout/mobile-shell";

/** 9. 사주 본해설 확장 */
export default function CommentaryExpandedPage() {
  return (
    <MobileShell>
      <AppHeader />

      <article className="px-4 pb-28 pt-2">
        <button
          type="button"
          className="flex w-full items-start gap-2 rounded-xl bg-neutral-50 px-3 py-4 text-left"
        >
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-pink-400" />
          <span className="flex-1 text-base font-bold leading-snug text-neutral-900">
            폭풍우 치는 정글 속에서 기어코 꽃을 피워내는 &apos;강철 멘탈 야생화&apos;
          </span>
          <ChevronUp className="h-5 w-5 shrink-0 text-neutral-400" />
        </button>

        <div className="mt-4 space-y-4 text-sm leading-relaxed text-neutral-700">
          <p>
            당신의 일간은 <strong>기토(己土)</strong>로, 덩굴과 같은 유연함 속에 뿌리를 내린
            성향이 있습니다. 주변의 <strong>목(木)</strong> 기운이 강할수록 스스로를 옥죄일 수
            있으니, 가끔은 불(火)의 기운처럼 드러나는 표현이 숨통을 트이게 합니다.
          </p>
          <p>
            이 해설은 와이어프레임 목업이며, 실제 서비스에서는 AI·만세력 엔진 결과를 합쳐
            생성됩니다. 투자 조언은 참고용이며 법적 효력이 없습니다.
          </p>
        </div>
      </article>

      <Link
        href="/analysis/commentary"
        className="fixed bottom-24 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-brand-pink text-white shadow-lg"
        aria-label="공유"
      >
        <Share2 className="h-5 w-5" />
      </Link>
    </MobileShell>
  );
}
