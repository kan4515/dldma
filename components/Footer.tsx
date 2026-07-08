import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-cocoa px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/images/chungchunaram-logo.png"
            alt="청춘아람 로고"
            width={120}
            height={50}
            className="h-7 w-auto"
          />
          <span className="font-black text-white">이음 X 청춘아람</span>
        </div>
        <p>청년들이 편하게 배우고 참여하는 문화공간</p>
      </div>
    </footer>
  );
}
