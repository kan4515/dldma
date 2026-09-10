import { NextRequest, NextResponse } from "next/server";
import { randomInt } from "node:crypto";
import type { Application, ApplicationStatus } from "@/data/admin";

export const dynamic = "force-dynamic";
const table = "program_applications";
const statuses: ApplicationStatus[] = ["접수", "확인", "마감"];

function reply(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store, private" } });
}

function isAdmin(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;
  return Boolean(password && request.headers.get("x-admin-password") === password);
}

async function database(query: string, init: RequestInit = {}) {
  const url = (process.env.SUPABASE_URL || "https://nbywhntncypudgexqymy.supabase.co").replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!key) throw new Error("신청 저장소 연결이 준비되지 않았습니다. 담당자에게 문의해 주세요.");
  const response = await fetch(`${url}/rest/v1/${table}${query}`, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
    headers: {
      apikey: key,
      ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
  if (!response.ok) {
    // Do not log names, phone numbers, request bodies, or credentials.
    console.error("Applications database request failed", { status: response.status });
    throw new Error("신청 정보를 저장하거나 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
  }
  return response;
}

function fields(value: unknown) {
  if (!value || typeof value !== "object") return null;
  const body = value as Record<string, unknown>;
  const limits = { name: 100, phone: 50, program: 200, memo: 5000 };
  const result: Record<string, string> = {};
  for (const [key, limit] of Object.entries(limits)) {
    const value = body[key] ?? (key === "memo" ? "" : null);
    if (typeof value !== "string" || value.length > limit) return null;
    result[key] = value.trim();
  }
  return result.name && result.phone && result.program ? result as Pick<Application, "name" | "phone" | "program" | "memo"> : null;
}

function failure(error: unknown) {
  return reply({ message: error instanceof Error && error.name !== "TimeoutError" && error.name !== "TypeError"
    ? error.message : "연결을 확인한 뒤 다시 시도해 주세요." }, 503);
}

export async function GET(request: NextRequest) {
  if (!isAdmin(request)) return reply({ message: "관리자 비밀번호를 확인해 주세요." }, 401);
  try {
    const offset = Number(request.nextUrl.searchParams.get("offset") || "0");
    if (!Number.isSafeInteger(offset) || offset < 0) return reply({ message: "잘못된 조회 요청입니다." }, 400);
    const response = await database(`?select=id,name,phone,program,memo,status,createdAt&order=id.desc&limit=500&offset=${offset}`);
    const applications = await response.json();
    return reply({ applications, hasMore: applications.length === 500 });
  } catch (error) { return failure(error); }
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const values = fields(body);
  if (!values || typeof body.requestId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.requestId)) {
    return reply({ message: "이름, 연락처, 신청 강좌를 올바르게 입력해 주세요." }, 400);
  }
  try {
    await database("?on_conflict=request_id", {
      method: "POST",
      headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
      body: JSON.stringify({
        ...values, id: Date.now() * 1000 + randomInt(1000),
        request_id: body.requestId, status: "접수",
        createdAt: new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()).replace(/\. /g, ".").replace(/\.$/, ""),
      }),
    });
    return reply({ ok: true }, 201);
  } catch (error) { return failure(error); }
}

export async function PATCH(request: NextRequest) {
  if (!isAdmin(request)) return reply({ message: "관리자 비밀번호를 확인해 주세요." }, 401);
  const body = await request.json().catch(() => null);
  if (!body || !Number.isSafeInteger(body.id) || body.id <= 0 || !statuses.includes(body.status)) {
    return reply({ message: "변경할 신청 정보가 올바르지 않습니다." }, 400);
  }
  try {
    const response = await database(`?id=eq.${body.id}&select=id,name,phone,program,memo,status,createdAt`, {
      method: "PATCH", headers: { Prefer: "return=representation" },
      body: JSON.stringify({ status: body.status }),
    });
    const [application] = await response.json();
    return application ? reply({ application }) : reply({ message: "신청 정보를 찾을 수 없습니다." }, 404);
  } catch (error) { return failure(error); }
}

// Import legacy applications from the administrator's own browser.
// Duplicate IDs are ignored so retries never overwrite a newer server status.
export async function PUT(request: NextRequest) {
  if (!isAdmin(request)) return reply({ message: "관리자 비밀번호를 확인해 주세요." }, 401);
  const body = await request.json().catch(() => null);
  if (!body || !Array.isArray(body.applications) || body.applications.length < 1 || body.applications.length > 500) {
    return reply({ message: "가져올 신청 정보가 올바르지 않습니다." }, 400);
  }
  const rows = [];
  for (const item of body.applications) {
    const values = fields(item);
    if (!values || !Number.isSafeInteger(item.id) || item.id <= 1000 || !statuses.includes(item.status) ||
        typeof item.createdAt !== "string" || item.createdAt.length > 40) {
      return reply({ message: "기존 신청 정보 형식을 확인해 주세요." }, 400);
    }
    rows.push({ ...values, id: item.id, status: item.status, createdAt: item.createdAt });
  }
  try {
    await database("?on_conflict=id", {
      method: "POST", headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
      body: JSON.stringify(rows),
    });
    return reply({ ok: true });
  } catch (error) { return failure(error); }
}
