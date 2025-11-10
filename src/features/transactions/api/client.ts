// src/features/transactions/api/client.ts
import { isRecord, hasKey, isString } from "@/shared/lib/type-guards";
import {
  ApiError,
  type FieldErrors,
  isFieldErrors,
} from "@/shared/types/api/errors";
import type { TransactionResponse } from "@/features/dashboard/model/types";

// допоміжник для збирання query
function buildQuery(params: Record<string, string | number | undefined>) {
  const sp = new URLSearchParams();
  for (const [key, val] of Object.entries(params)) {
    if (val === undefined || val === "") continue;
    sp.set(key, String(val));
  }
  const qs = sp.toString();
  return qs ? `?${qs}` : "";
}

// загальна функція: тягнемо INCOME або EXPENSE
async function fetchTransactions(
  type: "INCOME" | "EXPENSE",
  opts?: {
    q?: string;           // пошук по опису
    category?: string;    // назва категорії
    range?: string;       // типу "this-month"
    limit?: number;
    signal?: AbortSignal;
  }
): Promise<TransactionResponse[]> {
  // припустимо, що в тебе 2 роути:
  // /api/transactions/income
  // /api/transactions/expense
  const base =
    type === "INCOME"
      ? "/api/transactions/income"
      : "/api/transactions/expense";

  const qs = buildQuery({
    q: opts?.q,
    category: opts?.category,
    range: opts?.range,
    limit: opts?.limit,
  });

  const res = await fetch(`${base}${qs}`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
    signal: opts?.signal,
  });

  if (!res.ok) {
    let body: unknown;
    try {
      body = await res.json();
    } catch {
      body = undefined;
    }

    let message = `Fetch ${type} failed with status ${res.status}`;
    let fieldErrors: FieldErrors | undefined;

    if (isRecord(body) && hasKey(body, "error")) {
      const errVal = body.error;
      if (isString(errVal)) {
        message = errVal;
      } else if (
        isRecord(errVal) &&
        hasKey(errVal, "fieldErrors") &&
        isFieldErrors(errVal.fieldErrors)
      ) {
        fieldErrors = errVal.fieldErrors;
        message = "Validation failed";
      }
    }

    const err: ApiError = Object.assign(new Error(message), {
      status: res.status,
      fieldErrors,
    });
    throw err;
  }

  const data = (await res.json()) as TransactionResponse[];
  return data;
}

// зручні обгортки
export async function getIncomeTransactions(opts?: {
  q?: string;
  category?: string;
  range?: string;
  limit?: number;
  signal?: AbortSignal;
}) {
  return fetchTransactions("INCOME", opts);
}

export async function getExpenseTransactions(opts?: {
  q?: string;
  category?: string;
  range?: string;
  limit?: number;
  signal?: AbortSignal;
}) {
  return fetchTransactions("EXPENSE", opts);
}
