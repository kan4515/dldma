import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "이음 | 청년 문화공간",
  description:
    "배움과 쉼, 재능나눔이 이어지는 지역 청년 문화공간 이음의 메인페이지입니다.",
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
