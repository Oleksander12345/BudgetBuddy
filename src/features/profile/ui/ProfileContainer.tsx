// src/features/profile/ui/ProfileContainer.tsx
"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import ProfileView from "./ProfileView";
import {
  changePasswordSchema,
  type ChangeFormValues,
} from "../model/schema";
import {
  useChangePasswordMutation,
  useCategoriesQuery,
  useAddCategoryMutation,
} from "../lib/hooks";
import { useExpensesQuery, useIncomesQuery } from "@/features/dashboard/lib/hooks";
import { buildChartData } from "../lib/chart";

export default function ProfileContainer() {
  const [open, setOpen] = React.useState(false);

  // ---- форма зміни паролю
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangeFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const changePasswordMutation = useChangePasswordMutation();

  const handleChangePassword = async (values: ChangeFormValues) => {
    try {
      await changePasswordMutation.mutateAsync(values);
      reset();
    } catch (e) {
      console.error(e);
    }
  };

  const handleFormSubmit = handleSubmit(handleChangePassword);

  // ---- категорії + додавання (для модалки)
  const addCategoryMutation = useAddCategoryMutation();

  const handleAddCategory = React.useCallback(
    async (payload: { name: string; kind: "INCOME" | "EXPENSE" }) => {
      try {
        await addCategoryMutation.mutateAsync(payload);
        setOpen(false); // закриваємо модалку тільки після успішного створення
      } catch (e) {
        console.error(e);
        // помилка піде в addCategoryMutation.error, її можна показати в модалці
      }
    },
    [addCategoryMutation, setOpen]
  );

  const isSavingCategory = addCategoryMutation.isPending;
  const addCategoryErrorMessage = addCategoryMutation.error?.message;

const [activeChart, setActiveChart] = React.useState<"expenses" | "incomes">(
  "incomes"
);
  const { data: expenses } = useExpensesQuery();
  const { data: incomes } = useIncomesQuery();

  const expensesChart = React.useMemo(
    () => (expenses ? buildChartData(expenses) : []),
    [expenses]
  );

  const incomesChart = React.useMemo(
    () => (incomes ? buildChartData(incomes) : []),
    [incomes]
  );

  const isSaving = isSubmitting || changePasswordMutation.isPending;

  return (
    <ProfileView
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      onSubmit={handleFormSubmit}
      register={register}
      errors={errors}
      isSaving={isSaving}
      expensesChart={expensesChart}
      activeChart={activeChart}
    onActiveChartChange={setActiveChart}
      incomesChart={incomesChart}
      onAddCategory={handleAddCategory}
      addCategoryLoading={isSavingCategory}
      addCategoryError={addCategoryErrorMessage}
    />
  );
}
