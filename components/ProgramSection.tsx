"use client";

import { useEffect, useState } from "react";
import { programs as initialPrograms, type Program } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

const accentClass = {
  orange: "bg-citrus/16 text-citrus ring-citrus/25",
  green: "bg-leaf/16 text-leaf ring-leaf/25",
  yellow: "bg-cream/12 text-cream ring-cream/20",
};

function applicationHref(programTitle: string) {
  return `/apply?program=${encodeURIComponent(programTitle)}`;
}

export function ProgramSection() {
  const [programs, setPrograms] = useState<Program[]>(initialPrograms);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/programs", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("프로그램을 불러오지 못했습니다.");
        return response.json() as Promise<{ programs: Program[] }>;
      })
      .then((data) => setPrograms(data.programs))
      .catch(() => setPrograms(initialPrograms))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="프로그램" className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="PROGRAM"
          title="프로그램"
          description="원하는 강좌 카드를 누르면 신청서 페이지로 이동합니다."
        />
        {loading ? <p className="mb-5 text-sm font-bold text-white/45">프로그램을 불러오는 중입니다.</p> : null}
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
