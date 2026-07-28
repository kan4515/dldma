"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  APPLICATION_STORAGE_KEY,
  applications as initialApplications,
  type Application,
  type ApplicationStatus,
} from "@/data/admin";
import {
  notices as initialNotices,
  programs as initialPrograms,
  reviews as initialReviews,
  type Program,
} from "@/data/site";

type Tab = "programs" | "notices" | "applications" | "reviews";

const tabs: { id: Tab; label: string }[] = [
  { id: "programs", label: "프로그램 관리" },
  { id: "notices", label: "공간소식 관리" },
  { id: "applications", label: "신청자 관리" },
  { id: "reviews", label: "후기 관리" },
];

const statusClass: Record<ApplicationStatus, string> = {
  접수: "bg-leaf/15 text-leaf ring-leaf/25",
  확인: "bg-citrus/15 text-citrus ring-citrus/25",
  마감: "bg-white/10 text-white/60 ring-white/15",
};

function loadSavedApplications() {
  if (typeof window === "undefined") return [];

  try {
    const saved = window.localStorage.getItem(APPLICATION_STORAGE_KEY);
    return saved ? (JSON.parse(saved) as Application[]) : [];
  } catch {
    return [];
  }
}

function saveApplications(applications: Application[]) {
  window.localStorage.setItem(APPLICATION_STORAGE_KEY, JSON.stringify(applications));
}

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("programs");
  const [programs, setPrograms] = useState(initialPrograms);
  const [notices, setNotices] = useState(initialNotices);
  const [reviews, setReviews] = useState(initialReviews);
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [selectedProgram, setSelectedProgram] = useState(initialPrograms[0]?.title ?? "");
  const [adminPassword, setAdminPassword] = useState("");
  const [programMessage, setProgramMessage] = useState("");
  const [programLoading, setProgramLoading] = useState(true);

  useEffect(() => {
    const syncApplications = () => {
      const savedApplications = loadSavedApplications();
      setApplications([...savedApplications, ...initialApplications]);
    };

    syncApplications();
    window.addEventListener("storage", syncApplications);
    window.addEventListener("ieum-applications-updated", syncApplications);

    return () => {
      window.removeEventListener("storage", syncApplications);
      window.removeEventListener("ieum-applications-updated", syncApplications);
    };
  }, []);

  useEffect(() => {
    const savedPassword = window.sessionStorage.getItem("ieum-admin-password") ?? "";
    setAdminPassword(savedPassword);

    fetch("/api/programs", { cache: "no-store" })
      .then((response) => response.json())
      .then((data: { programs?: Program[] }) => {
        if (data.programs) {
          setPrograms(data.programs);
          setSelectedProgram(data.programs[0]?.title ?? "");
        }
      })
      .catch(() => setProgramMessage("프로그램 목록을 불러오지 못했습니다."))
      .finally(() => setProgramLoading(false));
  }, []);

  const stats = useMemo(
    () => [
      { label: "등록 프로그램", value: programs.length },
      { label: "공간소식", value: notices.length },
      { label: "신청 접수", value: applications.length },
      { label: "후기", value: reviews.length },
    ],
    [applications.length, notices.length, programs.length, reviews.length],
  );

  async function addProgram(formData: FormData) {
    const title = String(formData.get("title") || "").trim();
    const category = String(formData.get("category") || "").trim();
    const schedule = String(formData.get("schedule") || "").trim();
    const description = String(formData.get("description") || "").trim();

    if (!title || !category || !schedule || !description) {
      setProgramMessage("모든 항목을 입력해 주세요.");
      return;
    }

    setProgramMessage("저장 중입니다.");
    const response = await fetch("/api/programs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": adminPassword,
      },
      body: JSON.stringify({ title, category, schedule, description, accent: "green" }),
    });
    const data = (await response.json()) as {
      program?: Program;
      message?: string;
      supabase?: { status?: number; code?: string; message?: string };
    };

    if (!response.ok || !data.program) {
      const diagnostic = data.supabase
        ? ` (Supabase ${data.supabase.status ?? ""}${data.supabase.code ? ` / ${data.supabase.code}` : ""}: ${data.supabase.message ?? "오류 내용 없음"})`
        : "";
      setProgramMessage(`${data.message ?? "프로그램 저장에 실패했습니다."}${diagnostic}`);
      return;
    }

    window.sessionStorage.setItem("ieum-admin-password", adminPassword);
    setPrograms((current) => [data.program!, ...current]);
    setSelectedProgram(title);
    setProgramMessage("등록되었습니다. 메인페이지에도 바로 표시됩니다.");
  }

  async function deleteProgram(title: string) {
    if (!window.confirm(`‘${title}’ 프로그램을 삭제할까요?`)) return;

    setProgramMessage("삭제 중입니다.");
    const response = await fetch(`/api/programs?title=${encodeURIComponent(title)}`, {
      method: "DELETE",
      headers: { "x-admin-password": adminPassword },
    });
    const data = (await response.json()) as {
      message?: string;
      supabase?: { status?: number; code?: string; message?: string };
    };

    if (!response.ok) {
      const diagnostic = data.supabase
        ? ` (Supabase ${data.supabase.status ?? ""}${data.supabase.code ? ` / ${data.supabase.code}` : ""}: ${data.supabase.message ?? "오류 내용 없음"})`
        : "";
      setProgramMessage(`${data.message ?? "프로그램 삭제에 실패했습니다."}${diagnostic}`);
      return;
    }

    window.sessionStorage.setItem("ieum-admin-password", adminPassword);
    setPrograms((current) => current.filter((item) => item.title !== title));
    setProgramMessage("삭제되었습니다.");
  }

  function addNotice(formData: FormData) {
    const title = String(formData.get("title") || "").trim();
    const date = String(formData.get("date") || "").trim();
    const summary = String(formData.get("summary") || "").trim();

    if (!title || !date || !summary) return;

    setNotices((current) => [{ title, date, summary }, ...current]);
  }

  function addReview(formData: FormData) {
    const name = String(formData.get("name") || "").trim();
    const program = String(formData.get("program") || "").trim();
    const comment = String(formData.get("comment") || "").trim();

    if (!name || !program || !comment) return;

    setReviews((current) => [{ name, program, comment }, ...current]);
  }

  function updateApplicationStatus(id: number, status: ApplicationStatus) {
    const updatedApplications = applications.map((application) =>
      application.id === id ? { ...application, status } : application,
    );

    setApplications(updatedApplications);
    saveApplications(updatedApplications.filter((application) => application.id > 1000));
  }

  return (
    <main className="min-h-screen px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-soft backdrop-blur md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl border border-white/10 bg-cocoa p-3">
              <Image
                src="/images/chungchunaram-logo.png"
                alt="청춘아람 로고"
                width={150}
                height={64}
                className="h-10 w-auto"
              />
            </div>
            <div>
              <p className="text-sm font-black tracking-[0.18em] text-leaf">ADMIN</p>
              <h1 className="mt-1 text-3xl font-black">이음 X 청춘아람 관리자페이지</h1>
              <p className="mt-2 text-sm text-white/60">
                프로그램, 소식, 신청자, 후기를 한 곳에서 관리하는 화면입니다.
              </p>
            </div>
          </div>
          <a
            href="/"
            className="rounded-full border border-white/15 px-5 py-3 text-center text-sm font-black text-white transition hover:border-leaf hover:text-leaf"
          >
            메인페이지 보기
          </a>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-soft"
            >
              <p className="text-sm font-bold text-white/55">{stat.label}</p>
              <p className="mt-3 text-4xl font-black text-leaf">{stat.value}</p>
            </article>
          ))}
        </section>

        <nav className="mt-8 flex gap-2 overflow-x-auto rounded-full border border-white/10 bg-white/[0.06] p-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap rounded-full px-5 py-3 text-sm font-black transition ${
                activeTab === tab.id
                  ? "bg-leaf text-cocoa"
                  : "text-white/65 hover:bg-white/10 hover:text-white"
              }`}
              type="button"
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <section className="mt-6">
          {activeTab === "programs" ? (
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
              <AdminForm title="새 프로그램 등록" action={addProgram}>
                <label className="grid gap-2 text-sm font-bold text-white/70">
                  관리자 비밀번호
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={(event) => setAdminPassword(event.target.value)}
                    placeholder="Vercel에 설정한 관리자 비밀번호"
                    className="rounded-2xl border border-white/10 bg-cocoa px-4 py-3 text-white outline-none placeholder:text-white/30 focus:border-leaf"
                  />
                </label>
                <TextInput name="title" label="프로그램명" placeholder="예: 드로잉 원데이 클래스" />
                <TextInput name="category" label="분류" placeholder="예: 취미 클래스" />
                <TextInput name="schedule" label="일정" placeholder="예: 매주 토요일 14:00" />
                <TextArea name="description" label="소개" placeholder="프로그램 설명을 입력하세요." />
                {programMessage ? (
                  <p className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-bold text-white/70">
                    {programMessage}
                  </p>
                ) : null}
              </AdminForm>
              <AdminList title="등록된 프로그램">
                {programLoading ? <p className="text-sm text-white/50">목록을 불러오는 중입니다.</p> : null}
                {programs.map((program) => (
                  <ItemCard key={`${program.title}-${program.schedule}`}>
                    <div>
                      <p className="text-sm font-black text-leaf">{program.category}</p>
                      <h3 className="mt-2 text-xl font-black text-white">{program.title}</h3>
                      <p className="mt-2 text-sm text-white/55">{program.schedule}</p>
                      <p className="mt-3 leading-7 text-white/65">{program.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteProgram(program.title)}
                      className="rounded-full border border-white/10 px-4 py-2 text-xs font-black text-white/60 hover:border-citrus hover:text-citrus"
                    >
                      삭제
                    </button>
                  </ItemCard>
                ))}
              </AdminList>
            </div>
          ) : null}

          {activeTab === "notices" ? (
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
              <AdminForm title="새 공간소식 등록" action={addNotice}>
                <TextInput name="title" label="제목" placeholder="예: 8월 프로그램 안내" />
                <TextInput name="date" label="날짜" placeholder="예: 2026.08.01" />
                <TextArea name="summary" label="내용" placeholder="공지 내용을 입력하세요." />
              </AdminForm>
              <AdminList title="등록된 공간소식">
                {notices.map((notice) => (
                  <ItemCard key={`${notice.title}-${notice.date}`}>
                    <div>
                      <p className="text-sm font-black text-leaf">{notice.date}</p>
                      <h3 className="mt-2 text-xl font-black text-white">{notice.title}</h3>
                      <p className="mt-3 leading-7 text-white/65">{notice.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setNotices((current) => current.filter((item) => item.title !== notice.title))}
                      className="rounded-full border border-white/10 px-4 py-2 text-xs font-black text-white/60 hover:border-citrus hover:text-citrus"
                    >
                      삭제
                    </button>
                  </ItemCard>
                ))}
              </AdminList>
            </div>
          ) : null}

          {activeTab === "applications" ? (
            <AdminList title="신청자 목록">
              <div className="mb-5 rounded-3xl border border-leaf/20 bg-leaf/10 p-5">
                <p className="text-sm font-black text-leaf">신청서 연결 완료</p>
                <p className="mt-2 leading-7 text-white/65">
                  메인페이지 프로그램 카드를 누르면 신청서가 열리고, 제출된 신청 내용이 이 목록에 표시됩니다.
                </p>
              </div>
              {applications.map((application) => (
                <ItemCard key={application.id}>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-black text-white">{application.name}</h3>
                      <span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${statusClass[application.status]}`}>
                        {application.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-white/55">
                      {application.program} · {application.phone} · {application.createdAt}
                    </p>
                    <p className="mt-3 leading-7 text-white/65">{application.memo || "문의사항 없음"}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(["접수", "확인", "마감"] as ApplicationStatus[]).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => updateApplicationStatus(application.id, status)}
                        className="rounded-full border border-white/10 px-4 py-2 text-xs font-black text-white/60 hover:border-leaf hover:text-leaf"
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </ItemCard>
              ))}
            </AdminList>
          ) : null}

          {activeTab === "reviews" ? (
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
              <AdminForm title="새 후기 등록" action={addReview}>
                <TextInput name="name" label="이름" placeholder="예: 참여자 D" />
                <label className="grid gap-2 text-sm font-bold text-white/70">
                  프로그램
                  <select
                    name="program"
                    value={selectedProgram}
                    onChange={(event) => setSelectedProgram(event.target.value)}
                    className="rounded-2xl border border-white/10 bg-cocoa px-4 py-3 text-white outline-none focus:border-leaf"
                  >
                    {programs.map((program) => (
                      <option key={program.title}>{program.title}</option>
                    ))}
                  </select>
                </label>
                <TextArea name="comment" label="후기" placeholder="후기 내용을 입력하세요." />
              </AdminForm>
              <AdminList title="등록된 후기">
                {reviews.map((review) => (
                  <ItemCard key={`${review.name}-${review.program}-${review.comment}`}>
                    <div>
                      <p className="text-sm font-black text-citrus">{review.program}</p>
                      <p className="mt-3 leading-7 text-white/70">“{review.comment}”</p>
                      <p className="mt-4 font-black text-white">{review.name}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReviews((current) => current.filter((item) => item.comment !== review.comment))}
                      className="rounded-full border border-white/10 px-4 py-2 text-xs font-black text-white/60 hover:border-citrus hover:text-citrus"
                    >
                      삭제
                    </button>
                  </ItemCard>
                ))}
              </AdminList>
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}

function AdminForm({
  title,
  action,
  children,
}: {
  title: string;
  action: (formData: FormData) => void;
  children: React.ReactNode;
}) {
  return (
    <form
      action={action}
      className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-soft"
    >
      <h2 className="text-2xl font-black text-white">{title}</h2>
      <div className="mt-6 grid gap-4">{children}</div>
      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-leaf px-6 py-4 font-black text-cocoa transition hover:bg-citrus"
      >
        등록하기
      </button>
    </form>
  );
}

function AdminList({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-soft">
      <h2 className="text-2xl font-black text-white">{title}</h2>
      <div className="mt-6 grid gap-4">{children}</div>
    </div>
  );
}

function ItemCard({ children }: { children: React.ReactNode }) {
  return (
    <article className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-cocoa/60 p-5 sm:flex-row sm:items-start sm:justify-between">
      {children}
    </article>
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
        placeholder={placeholder}
        className="rounded-2xl border border-white/10 bg-cocoa px-4 py-3 text-white outline-none placeholder:text-white/30 focus:border-leaf"
      />
    </label>
  );
}

function TextArea({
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
      <textarea
        name={name}
        placeholder={placeholder}
        rows={4}
        className="resize-none rounded-2xl border border-white/10 bg-cocoa px-4 py-3 text-white outline-none placeholder:text-white/30 focus:border-leaf"
      />
    </label>
  );
}
