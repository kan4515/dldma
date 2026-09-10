"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { programs as initialPrograms, type Program } from "@/data/site";

export function ApplicationForm() {
  const searchParams = useSearchParams();
  const requestedProgram = searchParams.get("program") ?? "";
  const initialProgram = useMemo(() => {
    return initialPrograms.some((program) => program.title === requestedProgram)
      ? requestedProgram
      : initialPrograms[0]?.title ?? "";
  }, [requestedProgram]);

  const [programs, setPrograms] = useState<Program[]>(initialPrograms);
  const [program, setProgram] = useState(initialProgram);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const submittingRef = useRef(false);
  const requestId = useRef<string | null>(null);

  useEffect(() => {
    fetch("/api/programs", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("프로그램 목록을 불러오지 못했습니다.");
        return response.json() as Promise<{ programs: Program[] }>;
      })
      .then((data) => {
        setPrograms(data.programs);
        setProgram(
          data.programs.some((item) => item.title === requestedProgram)
            ? requestedProgram
            : data.programs[0]?.title ?? "",
        );
      })
      .catch(() => {
        setPrograms(initialPrograms);
      });
  }, [requestedProgram]);

  async function submitApplication(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const memo = String(formData.get("memo") || "").trim();
    if (!name || !phone || !program) {
      setError("이름, 연락처, 신청 강좌를 입력해 주세요.");
      return;
    }
    submittingRef.current = true;
    setSubmitting(true);
    setError("");
    requestId.current ??= crypto.randomUUID();
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, memo, program, requestId: requestId.current }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "신청을 저장하지 못했습니다.");
      setSubmitted(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : "연결을 확인한 뒤 다시 시도해 주세요.");
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 text-center shadow-soft backdrop-blur">
          <Image
            src="/images/chungchunaram-logo.png"
            alt="청춘아람 로고"
            width={180}
            height={76}
            className="mx-auto h-12 w-auto"
            priority
          />
          <p className="mt-6 text-sm font-black tracking-[0.18em] text-leaf">
            APPLICATION
          </p>
          <h1 className="mt-2 text-3xl font-black sm:text-5xl">
            프로그램 신청서
          </h1>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-white/65">
            신청 정보를 남겨주시면 담당자가 확인 후 연락드립니다.
          </p>
        </header>

        <section className="mt-6 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-soft">
          {submitted ? (
            <div className="py-12 text-center">
              <p className="text-sm font-black tracking-[0.18em] text-leaf">DONE</p>
              <h2 className="mt-3 text-3xl font-black">신청이 접수되었습니다</h2>
              <p className="mx-auto mt-4 max-w-xl leading-8 text-white/65">
                담당자가 신청 내용을 확인한 후 남겨주신 연락처로 안내해 드립니다.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href="/"
                  className="rounded-full border border-white/15 px-7 py-4 font-black text-white transition hover:border-leaf hover:text-leaf"
                >
                  메인으로 돌아가기
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={submitApplication} className="grid gap-5">
              <fieldset disabled={submitting} className="grid min-w-0 gap-5">
              {error ? <p role="alert" className="text-citrus">{error}</p> : null}
              <label className="grid gap-2 text-sm font-bold text-white/70">
                신청 강좌
                <select
                  value={program}
                  onChange={(event) => setProgram(event.target.value)}
                  className="rounded-2xl border border-white/10 bg-cocoa px-4 py-4 text-white outline-none focus:border-leaf"
                >
                  {programs.map((item) => (
                    <option key={item.title}>{item.title}</option>
                  ))}
                </select>
              </label>
              <TextInput name="name" label="이름" placeholder="이름을 입력하세요" />
              <TextInput name="phone" label="연락처" placeholder="010-0000-0000" />
              <label className="grid gap-2 text-sm font-bold text-white/70">
                문의사항
                <textarea
                  name="memo"
                  rows={5}
                  placeholder="궁금한 점이나 요청사항을 입력하세요"
                  className="resize-none rounded-2xl border border-white/10 bg-cocoa px-4 py-4 text-white outline-none placeholder:text-white/30 focus:border-leaf"
                />
              </label>
              <button
                type="submit"
                className="rounded-full bg-leaf px-8 py-4 font-black text-cocoa transition hover:bg-citrus"
              >
                {submitting ? "신청을 저장하는 중…" : "신청 제출하기"}
              </button>
              </fieldset>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}

function TextInput({
  name,
  label,
  placeholder,
}: {
  name: string;
  label: string;
  placeholder: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-white/70">
      {label}
      <input
        name={name}
        required
        placeholder={placeholder}
        className="rounded-2xl border border-white/10 bg-cocoa px-4 py-4 text-white outline-none placeholder:text-white/30 focus:border-leaf"
      />
    </label>
  );
}
