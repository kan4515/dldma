import { programs } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

const accentClass = {
  orange: "bg-citrus/16 text-citrus ring-citrus/25",
  green: "bg-leaf/16 text-leaf ring-leaf/25",
  yellow: "bg-cream/12 text-cream ring-cream/20",
};

function applicationHref(programTitle: string) {
  const subject = encodeURIComponent(`[이음 X 청춘아람 프로그램 신청] ${programTitle}`);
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
              className="group flex min-h-64 flex-col rounded-3xl border border-white/10 bg-white/[0.07] p-6 shadow-soft backdrop-blur transition hover:-translate-y-1 hover:border-leaf/60 hover:bg-white/[0.1]"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${accentClass[program.accent]}`}
                >
                  {program.category}
                </span>
                <span className="text-xs font-bold text-white/40">{program.schedule}</span>
              </div>
              <h3 className="text-2xl font-black text-white">{program.title}</h3>
              <p className="mt-4 flex-1 leading-7 text-white/62">
                {program.description}
              </p>
              <span className="mt-6 inline-flex font-black text-leaf transition group-hover:text-citrus">
                신청하기
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
