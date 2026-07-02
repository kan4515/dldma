import { navigation } from "@/data/site";

const sectionIdByLabel: Record<string, string> = {
  "이음 소개": "이음-소개",
  프로그램: "프로그램",
  공간소식: "공간소식",
  후기: "후기",
};

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-cocoa/10 bg-cream/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#" className="flex items-center gap-2" aria-label="이음 홈">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-citrus text-lg font-black text-white shadow-soft">
            이
          </span>
          <span className="text-2xl font-black tracking-tight text-cocoa">이음</span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item}
              href={`#${sectionIdByLabel[item]}`}
              className="text-sm font-semibold text-cocoa/75 transition hover:text-citrus"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#프로그램"
          className="rounded-full bg-cocoa px-5 py-2.5 text-sm font-bold text-white transition hover:bg-citrus"
        >
          강좌 신청
        </a>
      </nav>
    </header>
  );
}
