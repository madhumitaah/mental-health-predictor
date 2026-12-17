import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BACKEND_URL = (process.env.BACKEND_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");

export async function GET() {
  try {
    // /openapi.json is served by every FastAPI app and doesn't depend on custom routes.
    const res = await fetch(`${BACKEND_URL}/openapi.json`, {
      signal: AbortSignal.timeout(4_000),
      cache: "no-store",
    });
    return NextResponse.json({ status: res.ok ? "ok" : "down" });
  } catch {
    return NextResponse.json({ status: "down" });
  }
}
