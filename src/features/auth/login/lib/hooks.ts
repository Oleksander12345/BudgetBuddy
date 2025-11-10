// src/features/auth/login/lib/hooks.ts
"use client";

import { useMutation } from "@tanstack/react-query";
import type { SubmitHandler, UseFormSetError } from "react-hook-form";

import { login as loginRequest, type ApiError } from "../api/client";
import type { LoginFormValues } from "../model/schema";

/** Хук мутації логіна */
export function useLoginMutation() {
  return useMutation<void, ApiError, LoginFormValues>({
    mutationFn: (values) => loginRequest(values),
  });
}

/** Створює onSubmit для RHF з мапінгом помилок бекенда/валідації */
export function makeLoginOnSubmit(
  mutate: ReturnType<typeof useLoginMutation>["mutateAsync"],
  setError: UseFormSetError<LoginFormValues>,
  onSuccess?: () => void
): SubmitHandler<LoginFormValues> {
  return async (values) => {
    try {
      await mutate(values);
      onSuccess?.();
    } catch (e) {
      const err = e as ApiError;

      // 400 — помилки валідації форми (flatten.fieldErrors)
      if (err.status === 400 && err.fieldErrors) {
        for (const [field, msg] of Object.entries(err.fieldErrors)) {
          const message = Array.isArray(msg) ? msg.join(", ") : msg;
          setError(field as keyof LoginFormValues, { message });
        }
        return;
      }

      // 401 — невірний емейл/пароль
      if (err.status === 401) {
        setError("root", { message: "Невірний email або пароль" });
        return;
      }

      // 429 — забагато спроб
      if (err.status === 429) {
        setError("root", {
          message: "Забагато спроб входу. Спробуйте пізніше.",
        });
        return;
      }

      // Інші помилки
      setError("root", { message: err.message || "Щось пішло не так" });
    }
  };
}
