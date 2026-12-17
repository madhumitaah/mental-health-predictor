import { apiErrorSchema, predictResponseSchema, type FieldName, type StudentFormValues } from "./schema";

export class ApiError extends Error {
  readonly fieldErrors: Partial<Record<FieldName, string[]>>;

  constructor(message: string, fieldErrors: Partial<Record<FieldName, string[]>> = {}) {
    super(message);
    this.name = "ApiError";
    this.fieldErrors = fieldErrors;
  }
}

export async function requestPrediction(values: StudentFormValues): Promise<number> {
  let res: Response;
  try {
    res = await fetch("/api/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
  } catch {
    throw new ApiError("Couldn't reach the server. Check your connection and try again.");
  }

  const body: unknown = await res.json().catch(() => null);

  if (!res.ok) {
    const parsed = apiErrorSchema.safeParse(body);
    if (parsed.success) {
      throw new ApiError(
        parsed.data.error,
        (parsed.data.fieldErrors ?? {}) as Partial<Record<FieldName, string[]>>,
      );
    }
    throw new ApiError("The prediction failed. Try again in a moment.");
  }

  const parsed = predictResponseSchema.safeParse(body);
  if (!parsed.success) {
    throw new ApiError("The server sent back a result in an unexpected format.");
  }
  return parsed.data.score;
}
