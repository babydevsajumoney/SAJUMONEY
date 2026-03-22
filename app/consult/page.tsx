import { AppHeader } from "@/components/layout/app-header";
import { MobileShell } from "@/components/layout/mobile-shell";

export default function ConsultPage() {
  return (
    <MobileShell>
      <AppHeader />
      <div className="px-4 py-10 text-center text-sm text-neutral-600">
        사주상담 화면은 추후 오픈 예정입니다.
      </div>
    </MobileShell>
  );
}
