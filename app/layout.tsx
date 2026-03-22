import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SajuMoney — 사주머니",
  description: "Saju analysis and AI investment insights",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}
