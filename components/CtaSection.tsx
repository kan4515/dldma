export function CtaSection() {
  return (
    <section className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-leaf/25 bg-gradient-to-br from-leaf/20 via-citrus/14 to-white/6 px-6 py-14 text-center shadow-glow sm:px-10">
        <p className="mb-4 text-sm font-black tracking-[0.18em] text-leaf">
          JOIN
        </p>
        <h2 className="text-3xl font-black leading-tight text-white sm:text-5xl">
          마음에 드는 강좌를 골라 신청해보세요
        </h2>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/70">
          프로그램 카드에서 원하는 강좌를 누르면 신청 메일을 바로 작성할 수 있습니다.
        </p>
        <a
          href="#프로그램"
          className="mt-8 inline-flex rounded-full bg-leaf px-8 py-4 font-black text-cocoa transition hover:-translate-y-0.5 hover:bg-citrus"
        >
          프로그램 보러가기
        </a>
      </div>
    </section>
  );
}
