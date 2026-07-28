import { NextRequest, NextResponse } from "next/server";
import { programs as fallbackPrograms, type Program } from "@/data/site";

export const dynamic = "force-dynamic";

function config() {
  return {
    url: (process.env.SUPABASE_URL || "https://nbywhntncypudgexqymy.supabase.co").replace(/\/+$/, ""),
    key: process.env.SUPABASE_SERVICE_ROLE_KEY?.trim(),
    adminPassword: process.env.ADMIN_PASSWORD,
  };
}

function missingConfig() {
  const { url, key } = config();
  const missing: string[] = [];
  if (!url) missing.push("SUPABASE_URL");
  if (!key) missing.push("SUPABASE_SERVICE_ROLE_KEY");
  return missing;
}

function isConfigured() {
  return missingConfig().length === 0;
}

function isAdmin(request: NextRequest) {
  const { adminPassword } = config();
  return Boolean(adminPassword && request.headers.get("x-admin-password") === adminPassword);
}

function supabaseHeaders() {
  const { key } = config();
  const headers: Record<string, string> = {
    apikey: key!,
    "Content-Type": "application/json",
  };

  // Legacy service_role keys are JWTs and may be used as a Bearer token.
  // New sb_secret_ keys authenticate through the apikey header only.
  if (key?.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${key}`;
  }

  return headers;
}

type SupabaseError = {
  code?: string;
  details?: string;
  hint?: string;
  message?: string;
};

async function readSupabaseError(response: Response) {
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    const error = (await response.json().catch(() => ({}))) as SupabaseError;
    return {
      status: response.status,
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    };
  }

  return {
    status: response.status,
    message: (await response.text().catch(() => "")).slice(0, 500) || response.statusText,
  };
}

function reportSupabaseError(operation: "list" | "create" | "delete", error: Awaited<ReturnType<typeof readSupabaseError>>) {
  // Supabase error payloads contain schema diagnostics, not request headers.
  // Never include the API key or the outbound headers in this log.
  console.error("Supabase programs REST error", { operation, ...error });
}

function normalizeProgram(program: Partial<Program>): Program {
  return {
    title: String(program.title ?? ""),
    category: String(program.category ?? ""),
    description: String(program.description ?? ""),
    schedule: String(program.schedule ?? ""),
    accent:
      program.accent === "orange" || program.accent === "yellow"
        ? program.accent
        : "green",
  };
}

export async function GET() {
  if (!isConfigured()) {
    return NextResponse.json({
      programs: fallbackPrograms,
      configured: false,
      missing: missingConfig(),
    });
  }

  const { url } = config();
  const response = await fetch(
    `${url}/rest/v1/programs?select=*`,
    { headers: supabaseHeaders(), cache: "no-store" },
  );

  if (!response.ok) {
    const error = await readSupabaseError(response);
    reportSupabaseError("list", error);
    return NextResponse.json(
      { message: "프로그램 목록을 불러오지 못했습니다." },
      { status: 502 },
    );
  }

  const programs = ((await response.json()) as Partial<Program>[]).map(normalizeProgram);
  return NextResponse.json({ programs, configured: true });
}

export async function POST(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ message: "관리자 비밀번호가 올바르지 않습니다." }, { status: 401 });
  }

  if (!isConfigured()) {
    return NextResponse.json(
      { message: `Vercel에서 ${missingConfig().join(", ")} 값을 읽지 못하고 있습니다.` },
      { status: 503 },
    );
  }

  const body = (await request.json()) as Partial<Program>;
  const title = String(body.title ?? "").trim();
  const category = String(body.category ?? "").trim();
  const schedule = String(body.schedule ?? "").trim();
  const description = String(body.description ?? "").trim();

  if (!title || !category || !schedule || !description) {
    return NextResponse.json({ message: "모든 항목을 입력해 주세요." }, { status: 400 });
  }

  const program = {
    title,
    category,
    schedule,
    description,
  };

  const { url } = config();
  const response = await fetch(`${url}/rest/v1/programs`, {
    method: "POST",
    headers: { ...supabaseHeaders(), Prefer: "return=representation" },
    body: JSON.stringify(program),
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await readSupabaseError(response);
    reportSupabaseError("create", error);
    const duplicate = response.status === 409;
    return NextResponse.json(
      {
        message: duplicate ? "같은 이름의 프로그램이 이미 있습니다." : "프로그램 저장에 실패했습니다.",
        supabase: { status: error.status, code: error.code, message: error.message },
      },
      { status: duplicate ? 409 : 502 },
    );
  }

  const [created] = (await response.json()) as Partial<Program>[];
  return NextResponse.json({ program: normalizeProgram(created ?? program) }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ message: "관리자 비밀번호가 올바르지 않습니다." }, { status: 401 });
  }

  if (!isConfigured()) {
    return NextResponse.json(
      { message: `Vercel에서 ${missingConfig().join(", ")} 값을 읽지 못하고 있습니다.` },
      { status: 503 },
    );
  }

  const title = request.nextUrl.searchParams.get("title")?.trim();
  if (!title) {
    return NextResponse.json({ message: "삭제할 프로그램을 찾을 수 없습니다." }, { status: 400 });
  }

  const { url } = config();
  const response = await fetch(`${url}/rest/v1/programs?title=eq.${encodeURIComponent(title)}`, {
    method: "DELETE",
    headers: supabaseHeaders(),
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await readSupabaseError(response);
    reportSupabaseError("delete", error);
    return NextResponse.json(
      {
        message: "프로그램 삭제에 실패했습니다.",
        supabase: { status: error.status, code: error.code, message: error.message },
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
