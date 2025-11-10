// src/features/profile/lib/hooks.ts
"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { ChangeFormValues } from "../model/schema";
import {
  changePassword,
  addCategory,
  getCategories,
} from "../api/client";
import type { ApiError } from "@/shared/types/api/errors";

const PROFILE_KEYS = {
  categories: ["profile", "categories"] as const,
};

// те, що приходить з бека
export type CategoryDto = {
  id: string;
  name: string;
  type: "INCOME" | "EXPENSE";
};

export function useCategoriesQuery() {
  return useQuery<CategoryDto[], ApiError>({
    queryKey: PROFILE_KEYS.categories,
    queryFn: () => getCategories(),
    staleTime: 30_000,
  });
}

// зміна пароля — повертаємо те, що повертає client.ts
export function useChangePasswordMutation() {
  return useMutation<{ success: true }, ApiError, ChangeFormValues>({
    mutationFn: (values) => changePassword(values),
  });
}

// додати категорію: модалка шле {name, kind}, ми всередині мапимо на {name, type}
export function useAddCategoryMutation() {
  const qc = useQueryClient();

  return useMutation<
    CategoryDto,
    ApiError,
    { name: string; kind: "INCOME" | "EXPENSE" }
  >({
    mutationFn: (payload) =>
      addCategory({
        name: payload.name,
        // бек чекає "type", модалка дає "kind"
        type: payload.kind,
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: PROFILE_KEYS.categories });
    },
  });
}
