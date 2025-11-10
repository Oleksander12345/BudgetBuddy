"use client";

import React from "react";
import { Target } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import BudgetPieChart from "./components/BudgetPieChart";
import AddCategoryModal from "./modals/AddCategoryModal";
import {
  changePasswordSchema,
  type ChangeFormValues,
} from "../model/schema";
import {
  useChangePasswordMutation,
  useCategoriesQuery,
  useAddCategoryMutation,
} from "../lib/hooks";

// 👇 додамо ці хуки, якщо ти вже їх маєш у dashboard – можна імпортувати звідти
import { useIncomesQuery } from "@/features/dashboard/lib/hooks"; // або звідти, де вони в тебе лежать
import { useExpensesQuery } from "@/features/dashboard/lib/hooks";

export default function ProfileView() {
  const [open, setOpen] = React.useState(false);

  // форма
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

  const onSubmit = async (values: ChangeFormValues) => {
    try {
      await changePasswordMutation.mutateAsync(values);
      reset();
    } catch (e) {
      console.error(e);
    }
  };

  // категорії (для списку/модалки)
  const { data: categories, isLoading: catLoading } = useCategoriesQuery();
  const addCategoryMutation = useAddCategoryMutation();

  const handleAddCategory = async (payload: { name: string; kind: "INCOME" | "EXPENSE" }) => {
    try {
      await addCategoryMutation.mutateAsync(payload);
      setOpen(false);
    } catch (e) {
      console.error(e);
    }
  };

  // 👇 тягнемо реальні транзакції
  const { data: incomes } = useIncomesQuery();   // 0 → ти на бекові зробиш "усі"
  const { data: expenses } = useExpensesQuery();

  // 👇 рахуємо суми по категоріях
  const chartData = React.useMemo(() => {
    // якщо ще нічого не прийшло — покажемо пусте
    if (!categories) return [];

    // підготуємо мапу: назва категорії -> сума
    const totals = new Map<string, number>();

    // доходи
    if (incomes) {
      for (const tx of incomes) {
        const catName = tx.category?.name ?? "Other";
        const amount = typeof tx.amount === "string" ? Number(tx.amount) : tx.amount;
        totals.set(catName, (totals.get(catName) ?? 0) + (amount || 0));
      }
    }

    // витрати
    if (expenses) {
      for (const tx of expenses) {
        const catName = tx.category?.name ?? "Other";
        const amount = typeof tx.amount === "string" ? Number(tx.amount) : tx.amount;
        totals.set(catName, (totals.get(catName) ?? 0) + (amount || 0));
      }
    }

    // якщо взагалі немає транзакцій — просто покажемо категорії як 1
    if (totals.size === 0) {
      return categories.map((c) => ({
        label: c.name,
        amount: 1,
      }));
    }

    // перетворюємо в масив для чарта
    return Array.from(totals.entries()).map(([label, amount]) => ({
      label,
      amount,
    }));
  }, [categories, incomes, expenses]);

  return (
    <main className="p-4 text-white/90">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white">Profile</h1>
          <p className="mt-1 text-sm text-white/45">
            Manage your account and budget goals
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/6 px-4 py-2 text-sm font-medium text-white hover:bg-white/9 focus:outline-none focus:ring-2 focus:ring-white/20"
        >
          <Target className="size-4 text-white/80" />
          Add category
        </button>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* форма зміни паролю */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#0b0d10_0%,#0b0d10_85%,#0a0c0f_100%)] p-4 shadow-lg"
        >
          <h2 className="mb-4 text-lg font-semibold text-white">Change Password</h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm text-white/70">Current password</label>
              <input
                type="password"
                {...register("currentPassword")}
                className="h-10 w-full rounded-xl border border-white/10 bg-white/6 px-3 text-white/90 outline-none ring-1 ring-white/10 placeholder:text-white/35 focus:border-white/20 focus:ring-white/20"
              />
              {errors.currentPassword && (
                <p className="mt-1 text-xs text-red-400">{errors.currentPassword.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm text-white/70">New password</label>
              <input
                type="password"
                {...register("newPassword")}
                className="h-10 w-full rounded-xl border border-white/10 bg-white/6 px-3 text-white/90 outline-none ring-1 ring-white/10 placeholder:text-white/35 focus:border-white/20 focus:ring-white/20"
              />
              {errors.newPassword && (
                <p className="mt-1 text-xs text-red-400">{errors.newPassword.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm text-white/70">Confirm password</label>
              <input
                type="password"
                {...register("confirmPassword")}
                className="h-10 w-full rounded-xl border border-white/10 bg-white/6 px-3 text-white/90 outline-none ring-1 ring-white/10 placeholder:text-white/35 focus:border-white/20 focus:ring-white/20"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-400">{errors.confirmPassword.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting || changePasswordMutation.isPending}
              className="mt-2 h-10 w-full rounded-xl bg-emerald-500 font-semibold hover:brightness-95 disabled:opacity-60"
            >
              {isSubmitting || changePasswordMutation.isPending ? "Saving..." : "Save"}
            </button>
          </div>
        </form>

        {/* діаграма */}
        <section className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#0b0d10_0%,#0b0d10_85%,#0a0c0f_100%)] p-4 shadow-lg">
          {catLoading ? (
            <p className="text-sm text-white/50">Loading categories...</p>
          ) : (
            <BudgetPieChart title="My categories" categories={chartData} />
          )}
        </section>
      </div>

      <AddCategoryModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleAddCategory}
      />
    </main>
  );
}
