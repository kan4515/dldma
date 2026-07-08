import Image from "next/image";
import { navigation } from "@/data/site";

const sectionIdByLabel: Record<string, string> = {
  "이음 소개": "이음-소개",
  프로그램: "프로그램",
  공간소식: "공간소식",
  후기: "후기",
};

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-cocoa/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="이음 X 청춘아람 홈">
          <Image
            src="/images/chungchunaram-logo.png"
            alt="청춘아람 로고"
            width={150}
            height={64}
            className="h-9 w-auto"
            priority
          />
          <span className="hidden text-sm font-black tracking-wide text-white sm:inline">
            이음 X 청춘아람
          </span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item}
              href={`#${sectionIdByLabel[item]}`}
              className="text-sm font-semibold text-white/70 transition hover:text-leaf"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#프로그램"
          className="rounded-full bg-leaf px-5 py-2.5 text-sm font-black text-cocoa transition hover:bg-citrus"
        >
          강좌 신청
        </a>
      </nav>
    </header>
  );
}
