import { notices } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function NoticeSection() {
  return (
    <section id="공간소식" className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="NEWS"
          title="공간소식"
          description="이음 X 청춘아람에서 열리는 프로그램과 운영 소식을 전합니다."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {notices.map((notice) => (
            <article
              key={notice.title}
              className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-soft backdrop-blur"
            >
              <time className="text-sm font-black text-leaf">{notice.date}</time>
              <h3 className="mt-4 text-xl font-black leading-snug text-white">
                {notice.title}
              </h3>
              <p className="mt-4 leading-7 text-white/62">{notice.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
