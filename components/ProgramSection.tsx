import { programs } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

const accentClass = {
  orange: "bg-orange-100 text-orange-700",
  green: "bg-lime-100 text-lime-800",
  yellow: "bg-yellow-100 text-yellow-800",
};

function applicationHref(programTitle: string) {
  const subject = encodeURIComponent(`[이음 프로그램 신청] ${programTitle}`);
  const body = encodeURIComponent(
    `신청하고 싶은 강좌: ${programTitle}\n이름:\n연락처:\n문의사항:`,
  );

  return `mailto:hello@ieum.space?subject=${subject}&body=${body}`;
}

export function ProgramSection() {
  return (
    <section id="프로그램" className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="PROGRAM"
          title="프로그램"
          description="원하는 강좌 카드를 누르면 바로 신청 메일을 작성할 수 있습니다."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <a
              key={program.title}
              href={applicationHref(program.title)}
              className="flex min-h-64 flex-col rounded-3xl border border-cocoa/10 bg-linen p-6 shadow-soft transition hover:-translate-y-1 hover:border-citrus"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-black ${accentClass[program.accent]}`}
                >
                  {program.category}
                </span>
                <span className="text-xs font-bold text-cocoa/45">{program.schedule}</span>
              </div>
              <h3 className="text-2xl font-black text-cocoa">{program.title}</h3>
              <p className="mt-4 flex-1 leading-7 text-cocoa/68">
                {program.description}
              </p>
              <span className="mt-6 inline-flex font-black text-citrus transition">
                신청하기
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
