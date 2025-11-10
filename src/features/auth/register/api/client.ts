// src/features/auth/register/api/client.ts
import { registerSchema, type RegisterFormValues } from "../model/schema";
import { RegisterResponse } from "../model/types";
import { ApiError } from "@/shared/types/api/errors";
import type { FieldErrors } from "@/shared/types/api/errors";
import { isRecord, hasKey, isFieldErrors } from "@/shared/lib/type-guards";

export async function register(
  payload: RegisterFormValues,
  opts?: { signal?: AbortSignal }
): Promise<RegisterResponse> {
  const parsed = registerSchema.safeParse(payload);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const where = issue?.path?.length ? issue.path.join(".") : "root";
    const err = new Error(
      `Invalid register payload at ${where}: ${issue?.message}`
    ) as ApiError;
    err.status = 400;
    err.fieldErrors = parsed.error.flatten().fieldErrors;
    throw err;
  }

  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    cache: "no-store",
    body: JSON.stringify(parsed.data),
    signal: opts?.signal,
  });

  if (!res.ok) {
    let body: unknown;
    try {
      body = await res.json();
    } catch {
      /* empty */
    }

    let message = `Register failed with status ${res.status}`;
    let fieldErrors: FieldErrors | undefined;

    if (isRecord(body) && hasKey(body, "error")) {
      const errVal = body.error;
      if (typeof errVal === "string") {
        message = errVal;
      } else if (isRecord(errVal) && hasKey(errVal, "fieldErrors")) {
        fieldErrors = errVal.fieldErrors as FieldErrors;
      }
    }

    if (isRecord(body) && hasKey(body, "details")) {
      const details = body.details;
      if (
        isRecord(details) &&
        hasKey(details, "fieldErrors") &&
        isFieldErrors(details.fieldErrors)
      ) {
        fieldErrors = details.fieldErrors;
        message = "Validation failed";
      }
    }

    const err: ApiError = Object.assign(new Error(message), {
      status: res.status,
      fieldErrors,
    });
    throw err;
  }
  const data = (await res.json()) as RegisterResponse;
  return data;
}