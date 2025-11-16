// src/features/profile/api/client.ts
import { changePasswordSchema, addCategorySchema, ChangeFormValues, AddCategoryFormValues } from "../model/schema";
import type { ApiError, FieldErrors } from "@/shared/types/api/errors";
import { isRecord, hasKey, isString } from "@/shared/lib/type-guards";

export async function changePassword(
  payload: ChangeFormValues,
  opts?: { signal?: AbortSignal }
): Promise<{ success: true }> {
  const parsed = changePasswordSchema.safeParse(payload);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const where = issue?.path?.length ? issue.path.join(".") : "root";
    const err = new Error(
      `Invalid payload at ${where}: ${issue?.message}`
    ) as ApiError;
    err.status = 400;
    err.fieldErrors = parsed.error.flatten().fieldErrors;
    throw err;
  }
  const res = await fetch("/api/profile/change-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
    signal: opts?.signal,
  });

  if (!res.ok) {
    let body: unknown;
    try {
      body = await res.json();
    } catch {
      /* empty */
    }

    let message = `Change password failed with status ${res.status}`;
    let fieldErrors: FieldErrors | undefined;

    if (isRecord(body) && hasKey(body, "error")) {
      const errVal = body.error;
      if (isString(errVal)) {
        message = errVal;
      } else if (isRecord(errVal) && hasKey(errVal, "fieldErrors")) {
        fieldErrors = errVal.fieldErrors as FieldErrors;
      }
    }

    const err: ApiError = Object.assign(new Error(message), {
      status: res.status,
      fieldErrors,
    });
    throw err;
  }

  return { success: true };
}

export async function addCategory(
  payload: AddCategoryFormValues,
  opts?: { signal?: AbortSignal }
): Promise<{ id: string; name: string; type: "INCOME" | "EXPENSE" }> {
  const parsed = addCategorySchema.safeParse(payload);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const where = issue?.path?.length ? issue.path.join(".") : "root";
    const err = new Error(
      `Invalid payload at ${where}: ${issue?.message}`
    ) as ApiError;
    err.status = 400;
    err.fieldErrors = parsed.error.flatten().fieldErrors;
    throw err;
  }
  const res = await fetch("/api/categories", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
    signal: opts?.signal,
  });

  if (!res.ok) {
    const err: ApiError = Object.assign(
      new Error("Failed to create category"),
      { status: res.status }
    );
    throw err;
  }

  return (await res.json()) as {
    id: string;
    name: string;
    type: "INCOME" | "EXPENSE";
  };
}

export async function getCategories(opts?: {
  signal?: AbortSignal;
}): Promise<Array<{ id: string; name: string; type: "INCOME" | "EXPENSE" }>> {
  const res = await fetch("/api/categories", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    signal: opts?.signal,
  });

  if (!res.ok) {
    const err: ApiError = Object.assign(
      new Error("Failed to load categories"),
      { status: res.status }
    );
    throw err;
  }

  const data = (await res.json()) as Array<{
    id: string;
    name: string;
    type: "INCOME" | "EXPENSE";
  }>;
  return data;
}
