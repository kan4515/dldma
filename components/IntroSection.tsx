import { introItems } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function IntroSection() {
  return (
    <section id="이음-소개" className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="ABOUT"
          title="이음 X 청춘아람 소개"
          description="청년들이 편하게 배우고 참여할 수 있도록 이음과 청춘아람이 함께 준비한 문화공간입니다."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {introItems.map((item, index) => (
            <article
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 shadow-soft backdrop-blur transition hover:-translate-y-1 hover:border-leaf/45"
            >
              <span className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-leaf text-xl font-black text-cocoa">
                {index + 1}
              </span>
              <h3 className="text-xl font-black text-white">{item.title}</h3>
              <p className="mt-4 leading-7 text-white/64">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
