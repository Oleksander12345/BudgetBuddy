// src/features/auth/register/lib/hooks.ts
"use client";

import { useMutation } from "@tanstack/react-query";
import type { SubmitHandler, UseFormSetError } from "react-hook-form";
import { RegisterResponse } from "../model/types";
import { register as registerRequest  } from "../api/client";
import type { ApiError } from "@/shared/types/api/errors";
import type { RegisterFormValues } from "../model/schema";

/** Хук мутації реєстрації */
export function useRegisterMutation() {
  return useMutation<RegisterResponse, ApiError, RegisterFormValues>({
    mutationFn: (values) => registerRequest(values),
  });
}

/** Допоміжник: створює onSubmit для RHF з мапінгом помилок */
export function makeRegisterOnSubmit(
  mutate: ReturnType<typeof useRegisterMutation>["mutateAsync"],
  setError: UseFormSetError<RegisterFormValues>,
  onSuccess?: () => void
): SubmitHandler<RegisterFormValues> {
  return async (values) => {
    try {
      await mutate(values);
      onSuccess?.();
    } catch (e) {
      const err = e as ApiError;
      // 400 — валідація форми (flatten.fieldErrors)
      if (err.status === 400 && err.fieldErrors) {
        for (const [field, msg] of Object.entries(err.fieldErrors)) {
          const message = Array.isArray(msg) ? msg.join(", ") : msg;
          // field може бути ключем RegisterFormValues або "root"
          setError(field as keyof RegisterFormValues, { message });
        }
        return;
      }
      // 409 — email зайнятий
      if (err.status === 409) {
        setError("email", { message: "Email вже зареєстрований" });
        return;
      }
      // Інші помилки
      setError("root", { message: err.message || "Щось пішло не так" });
    }
  };
}
