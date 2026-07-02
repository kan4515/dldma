import { introItems } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function IntroSection() {
  return (
    <section id="이음-소개" className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="ABOUT IEUM"
          title="이음 소개"
          description="청년들이 편하게 배우고 참여할 수 있는 지역 문화공간입니다."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {introItems.map((item, index) => (
            <article
              key={item.title}
              className="rounded-3xl border border-cocoa/10 bg-white/75 p-7 shadow-soft"
            >
              <span className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-butter text-xl font-black text-cocoa">
                {index + 1}
              </span>
              <h3 className="text-xl font-black text-cocoa">{item.title}</h3>
              <p className="mt-4 leading-7 text-cocoa/70">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
