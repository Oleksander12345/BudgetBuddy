// src/features/profile/model/schema.ts
import { z } from "zod";

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(8, "Password must be at least 8 characters"),
    newPassword: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8, "Password must be at least 8 characters"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Password error",
    path: ["confirmPassword"],
  });

export type ChangeFormValues = z.infer<typeof changePasswordSchema>;

// модалка “додати категорію” (щоб потім у бек відправити)
export const addCategorySchema = z.object({
  name: z.string().min(2, "Введіть назву категорії"),
  type: z.enum(["INCOME", "EXPENSE"]),
});
export type AddCategoryFormValues = z.infer<typeof addCategorySchema>;

export const categorySchema = z.object({
  name: z.string().min(2, "Category name is too short"),
  type: z.enum(["INCOME", "EXPENSE"]).optional(),
});