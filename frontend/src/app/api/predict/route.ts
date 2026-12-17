import { NextResponse } from "next/server";
import { backendResponseSchema, studentSchema, toBackendPayload } from "@/lib/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BACKEND_URL = (process.env.BACKEND_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");
const TIMEOUT_MS = 15_000;

function fail(error: string, status: number, fieldErrors?: Record<string, string[]>) {
  return NextResponse.json({ error, fieldErrors }, { status });
}

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return fail("The request body must be valid JSON.", 400);
  }

  const parsed = studentSchema.safeParse(json);
  if (!parsed.success) {
    return fail(
      "Some answers are invalid. Fix the highlighted fields and try again.",
      422,
      parsed.error.flatten().fieldErrors as Record<string, string[]>,
    );
  }

  try {
    const res = await fetch(`${BACKEND_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(toBackendPayload(parsed.data)),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });

    if (!res.ok) {
      if (res.status === 422) {
        return fail("The prediction service rejected these values. Review your answers.", 422);
      }
      return fail("The prediction service hit an error. Try again in a moment.", 502);
    }

    const data = backendResponseSchema.safeParse(await res.json());
    if (!data.success) {
      return fail("The prediction service returned an unexpected response.", 502);
    }
    return NextResponse.json({ score: data.data.mental_health_score });
  } catch (err) {
    if (err instanceof DOMException && (err.name === "TimeoutError" || err.name === "AbortError")) {
      return fail("The prediction service took too long to respond. Try again.", 504);
    }
    return fail("Can't reach the prediction service. Make sure the FastAPI server is running.", 502);
  }
}
