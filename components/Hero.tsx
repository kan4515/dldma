import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 py-16 sm:px-8 lg:py-24">
      <div className="absolute left-1/2 top-16 h-72 w-72 -translate-x-1/2 rounded-full bg-leaf/20 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <div className="relative max-w-2xl">
          <p className="mb-5 inline-flex rounded-full border border-leaf/40 bg-white/5 px-4 py-2 text-sm font-black text-leaf shadow-glow">
            청년 문화공간 콜라보 프로젝트
          </p>
          <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            이음 X 청춘아람
          </h1>
          <p className="mt-6 max-w-xl text-xl font-bold leading-8 text-white/82">
            청춘이 모이고, 배움이 이어지는 새로운 문화공간
          </p>
          <p className="mt-4 max-w-xl text-base leading-8 text-white/62">
            이음의 편안한 커뮤니티에 청춘아람의 생동감 있는 에너지를 더해
            청년들이 배우고, 참여하고, 서로 연결되는 시간을 만듭니다.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#프로그램"
              className="rounded-full bg-leaf px-7 py-4 text-center font-black text-cocoa shadow-glow transition hover:-translate-y-0.5 hover:bg-citrus"
            >
              프로그램 둘러보기
            </a>
            <a
              href="#공간소식"
              className="rounded-full border border-white/15 bg-white/8 px-7 py-4 text-center font-black text-white transition hover:-translate-y-0.5 hover:border-leaf hover:text-leaf"
            >
              공간소식 보기
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-leaf/35 blur-xl" />
          <div className="absolute -bottom-8 -right-6 h-36 w-36 rounded-full bg-citrus/35 blur-xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-white/6 p-5 shadow-soft backdrop-blur">
            <div className="rounded-[1.5rem] border border-white/10 bg-cocoa/80 p-8">
              <Image
                src="/images/chungchunaram-logo.png"
                alt="청춘아람 로고"
                width={700}
                height={300}
                priority
                className="mx-auto h-auto w-full max-w-md"
              />
              <div className="mt-8 h-px bg-gradient-to-r from-transparent via-leaf to-transparent" />
              <p className="mt-6 text-center text-lg font-black text-white">
                이음과 청춘아람이 함께 만드는 청년 프로그램
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
