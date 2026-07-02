import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.92fr]">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex rounded-full bg-white/80 px-4 py-2 text-sm font-bold text-citrus shadow-soft">
            청년 문화공간 이음
          </p>
          <h1 className="text-4xl font-black leading-tight tracking-tight text-cocoa sm:text-5xl lg:text-6xl">
            배움과 쉼, 그리고 사람이 이어지는 공간
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-cocoa/75">
            이음은 청년들이 함께 배우고 나누며, 새로운 취미와 사람을 만나는 열린 문화공간입니다.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#프로그램"
              className="rounded-full bg-citrus px-7 py-4 text-center font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-cocoa"
            >
              프로그램 둘러보기
            </a>
            <a
              href="#공간소식"
              className="rounded-full border border-cocoa/15 bg-white/75 px-7 py-4 text-center font-black text-cocoa transition hover:-translate-y-0.5 hover:border-citrus hover:text-citrus"
            >
              공간소식 보기
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-leaf/45" />
          <div className="absolute -bottom-8 -right-4 h-32 w-32 rounded-full bg-butter/80" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-3 shadow-soft">
            <Image
              src="/images/ieum-lounge-hero.png"
              alt="밝고 따뜻한 청년 문화공간"
              width={1100}
              height={820}
              priority
              className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
