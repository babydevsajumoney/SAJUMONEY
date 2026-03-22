import { BottomNav } from "@/components/layout/bottom-nav";

export function MobileShell({
  children,
  showNav = true,
}: {
  children: React.ReactNode;
  showNav?: boolean;
}) {
  return (
    <div className={`mx-auto min-h-screen max-w-md bg-white ${showNav ? "pb-24" : ""}`}>
      {children}
      {showNav ? <BottomNav /> : null}
    </div>
  );
}
