// src/features/dashboard/lib/hooks.ts
"use client";

import { useMutation } from "@tanstack/react-query";
import type { SubmitHandler, UseFormSetError } from "react-hook-form";
import { TransactionResponse } from "../model/types";
import type { IncomeFormValues, ExpenseFormValues } from "../model/schema";
import { ApiError } from "@/shared/types/api/errors";
import { addIncome, addExpense, getIncomes, getExpense } from "../api/client";
import { useQuery } from "@tanstack/react-query";

export function useIncomeMutation() {
  return useMutation<TransactionResponse, ApiError, IncomeFormValues>({
    mutationFn: (values) => addIncome(values),
  });
}

export function makeIncomeOnSubmit(
  mutate: ReturnType<typeof useIncomeMutation>["mutateAsync"],
  setError: UseFormSetError<IncomeFormValues>,
  onSuccess?: () => void
): SubmitHandler<IncomeFormValues> {
  return async (values) => {
    try {
      await mutate(values);
      onSuccess?.();
    } catch (e) {
      const err = e as ApiError;

      if (err.status === 400 && err.fieldErrors) {
        for (const [field, msg] of Object.entries(err.fieldErrors)) {
          const message = Array.isArray(msg) ? msg.join(", ") : msg;
          setError(field as keyof IncomeFormValues, { message });
        }
        return;
      }

      setError("root", { message: err.message || "Щось пішло не так" });
    }
  };
}

export function useExpenseMutation() {
  return useMutation<TransactionResponse, ApiError, ExpenseFormValues>({
    mutationFn: (values) => addExpense(values)
  })
}

export function makeExpenseOnSubmit(
  mutate: ReturnType<typeof useExpenseMutation>['mutateAsync'],
  setError: UseFormSetError<ExpenseFormValues>,
  onSuccess: () => void
): SubmitHandler<ExpenseFormValues> {
  return async (values) => {
    try {
      await mutate(values)
      onSuccess?.();
    } catch(e) {
      const err = e as ApiError;
      if(err.status === 400 && err.fieldErrors) {
        for(const [field, msg] of Object.entries(err.fieldErrors)) {
          const message = Array.isArray(msg) ? msg.join('') : msg;
          setError(field as keyof ExpenseFormValues, { message })
        }
        return;
      }
      setError("root", { message: err.message || "Щось пішло не так" });
    }
  }
}

export function useIncomesQuery() {
  return useQuery<TransactionResponse[], ApiError>({
    queryKey: ["transactions", "income", "latest"],
    queryFn: () => getIncomes(),
    staleTime: 30_000
  });
}

export function useExpensesQuery() {
  return useQuery<TransactionResponse[], ApiError>({
    queryKey: ["transactions", "expense", "latest"],
    queryFn: () => getExpense(),
    staleTime: 30_000
  });
}
