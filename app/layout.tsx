import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "이음 X 청춘아람 | 청년 문화공간",
  description:
    "이음과 청춘아람이 함께 만드는 청년 문화공간 메인페이지입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
