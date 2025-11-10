// src/features/transactions/lib/hooks.ts
"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getIncomeTransactions,
  getExpenseTransactions,
} from "../api/client";
import type { TransactionResponse } from "@/features/dashboard/model/types";
import type { ApiError } from "@/shared/types/api/errors";

type TxFilters = {
  q?: string;
  category?: string | null;
  range?: string | null;
  limit?: number;
};

function normalizeCategory(category?: string | null) {
  if (!category || category === "All") return undefined;
  return category.toLowerCase();
}

export function useIncomeTransactions(filters: TxFilters) {
  const { q, category, range, limit = 50 } = filters;

  return useQuery<TransactionResponse[], ApiError>({
    queryKey: ["transactions", "income", { q, category, range, limit }],
    queryFn: () =>
      getIncomeTransactions({
        q,
        category: normalizeCategory(category),
        range: range ?? undefined,
        limit,
      }),
    staleTime: 30_000,
  });
}

export function useExpenseTransactions(filters: TxFilters) {
  const { q, category, range, limit = 50 } = filters;

  return useQuery<TransactionResponse[], ApiError>({
    queryKey: ["transactions", "expense", { q, category, range, limit }],
    queryFn: () =>
      getExpenseTransactions({
        q,
        category: normalizeCategory(category),
        range: range ?? undefined,
        limit,
      }),
    staleTime: 30_000,
  });
}
