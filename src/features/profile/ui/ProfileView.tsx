// src/features/profile/ui/ProfileView.tsx
"use client";

import React from "react";
import { Target } from "lucide-react";
import CategoryDonutChart from "./components/CategoryDonutChart";
import AddCategoryModal from "./modals/AddCategoryModal";
import { ProfileViewProps } from "../model/types";

export default function ProfileView({
  open,
  onOpen,
  onClose,
  onSubmit,
  register,
  errors,
  isSaving,
  expensesChart,
  incomesChart,
  activeChart,
  onActiveChartChange,
  addCategoryLoading,
  addCategoryError,
  onAddCategory,
}: ProfileViewProps) {
  // якщо активні витрати — беремо expensesChart, інакше incomesChart
  const currentChart =
    activeChart === "expenses" ? expensesChart : incomesChart;

  return (
    <main className="p-4 text-white/90">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Profile
          </h1>
          <p className="mt-1 text-sm text-white/45">
            Manage your account and budget goals
          </p>
        </div>

        <button
          type="button"
          onClick={onOpen}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/6 px-4 py-2 text-sm font-medium text-white hover:bg-white/9 focus:outline-none focus:ring-2 focus:ring-white/20"
        >
          <Target className="size-4 text-white/80" />
          Add category
        </button>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* форма зміни паролю */}
        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#0b0d10_0%,#0b0d10_85%,#0a0c0f_100%)] p-4 shadow-lg"
        >
          <h2 className="mb-4 text-lg font-semibold text-white">
            Change Password
          </h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm text-white/70">
                Current password
              </label>
              <input
                type="password"
                {...register("currentPassword")}
                className="h-10 w-full rounded-xl border border-white/10 bg-white/6 px-3 text-white/90 outline-none ring-1 ring-white/10 placeholder:text-white/35 focus:border-white/20 focus:ring-white/20"
              />
              {errors.currentPassword && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.currentPassword.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm text-white/70">
                New password
              </label>
              <input
                type="password"
                {...register("newPassword")}
                className="h-10 w-full rounded-xl border border-white/10 bg-white/6 px-3 text-white/90 outline-none ring-1 ring-white/10 placeholder:text-white/35 focus:border-white/20 focus:ring-white/20"
              />
              {errors.newPassword && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.newPassword.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm text-white/70">
                Confirm password
              </label>
              <input
                type="password"
                {...register("confirmPassword")}
                className="h-10 w-full rounded-xl border border-white/10 bg-white/6 px-3 text-white/90 outline-none ring-1 ring-white/10 placeholder:text-white/35 focus:border-white/20 focus:ring-white/20"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="mt-2 h-10 w-full rounded-xl bg-emerald-500 font-semibold hover:brightness-95 disabled:opacity-60"
            >
              {isSaving ? "Saving..." : "Save"}
            </button>
          </div>
        </form>

        {/* діаграма доходи/витрати */}
        <section className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#0b0d10_0%,#0b0d10_85%,#0a0c0f_100%)] p-4 shadow-lg">
          <div className="mb-3 flex items-center justify-between">
            {/* Статичний заголовок, не змінюється => нічого не шифтиться */}
            <h2 className="text-lg font-semibold text-white">
              Categories by category
            </h2>

            <div className="inline-flex rounded-full bg-white/5 p-1 text-xs">
              <button
                type="button"
                onClick={() => onActiveChartChange("expenses")}
                className={`px-3 py-1 rounded-full transition ${
                  activeChart === "expenses"
                    ? "bg-white text-slate-900"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Expenses
              </button>
              <button
                type="button"
                onClick={() => onActiveChartChange("incomes")}
                className={`px-3 py-1 rounded-full transition ${
                  activeChart === "incomes"
                    ? "bg-white text-slate-900"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Incomes
              </button>
            </div>
          </div>

          {addCategoryLoading ? (
            <p className="text-sm text-white/50">Loading categories...</p>
          ) : currentChart.length === 0 ? (
            <p className="mt-6 text-center text-sm text-white/45">
              No data to display yet.
            </p>
          ) : (
            <CategoryDonutChart
              categories={currentChart}
            />
          )}
        </section>
      </div>

      <AddCategoryModal
  open={open}
  onClose={onClose}
  onSave={onAddCategory}
  isSubmitting={addCategoryLoading}
  errorMessage={addCategoryError}
/>
    </main>
  );
}
