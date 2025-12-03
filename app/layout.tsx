import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "코딩 테스트 문제 보관함 ",
  description: "문제 풀고 기록하고 복습하기",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
