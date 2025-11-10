// src/features/profile/api/client.ts
import type {
  ChangeFormValues,
  AddCategoryFormValues,
} from "../model/schema";
import type { ApiError, FieldErrors } from "@/shared/types/api/errors";
import { isRecord, hasKey, isString } from "@/shared/lib/type-guards";

// ================== CHANGE PASSWORD ==================
export async function changePassword(
  payload: ChangeFormValues,
  opts?: { signal?: AbortSignal }
): Promise<{ success: true }> {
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
      /* ignore */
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

// ================== ADD CATEGORY ==================
export async function addCategory(
  payload: AddCategoryFormValues,
  opts?: { signal?: AbortSignal }
): Promise<{ id: string; name: string; type: "INCOME" | "EXPENSE" }> {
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

// ================== GET CATEGORIES ==================
// щоб діаграма/селект мали, що показувати
export async function getCategories(
  opts?: { signal?: AbortSignal }
): Promise<Array<{ id: string; name: string; type: "INCOME" | "EXPENSE" }>> {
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
