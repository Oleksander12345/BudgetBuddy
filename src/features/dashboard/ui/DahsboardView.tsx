// src/features/dashboard/ui/DashboardView.tsx
"use client";

import React from "react";
import MonthTable from "./table/MonthTable";
import IncomeTable from "./table/IncomeTable";
import ExpenseTable from "./table/ExpenseTabe";
import { DashboardProps } from "../model/types";

export default function DashboardView({ onNewIncome, onNewExpense }: DashboardProps) {
  const [monthMode, setMonthMode] = React.useState<"income" | "expense">("income");

  return (
    <main className="p-4">
      {/* хедер */}
      <div className="my-4 flex items-center justify-between">
        <h1 className="text-5xl font-bold text-white">Welcome back!</h1>

        <div className="flex gap-3">
          <button
            onClick={onNewIncome}
            className="cursor-pointer rounded-xl border border-white/10 bg-[linear-gradient(180deg,#0b0d10_0%,#0b0d10_80%,#0a0c0f_100%)] px-3 py-2 text-lg text-white/90 hover:bg-white/[0.07] transition"
          >
            New income
          </button>

          <button
            onClick={onNewExpense}
            className="cursor-pointer rounded-xl border border-white/10 bg-[linear-gradient(180deg,#0b0d10_0%,#0b0d10_80%,#0a0c0f_100%)] px-3 py-2 text-lg text-white/90 hover:bg-white/[0.07] transition"
          >
            New expense
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#0b0d10_0%,#0b0d10_80%,#0a0c0f_100%)] p-4 text-white/90 shadow-lg">
          <div className="mb-3 flex gap-2">
            <button
              onClick={() => setMonthMode("income")}
              className={`rounded-lg px-3 py-1 text-sm ${
                monthMode === "income"
                  ? "bg-white/10 text-white"
                  : "bg-white/0 text-white/50 hover:bg-white/5"
              }`}
            >
              Incomes
            </button>
            <button
              onClick={() => setMonthMode("expense")}
              className={`rounded-lg px-3 py-1 text-sm ${
                monthMode === "expense"
                  ? "bg-white/10 text-white"
                  : "bg-white/0 text-white/50 hover:bg-white/5"
              }`}
            >
              Expenses
            </button>
          </div>

          <MonthTable mode={monthMode} />
        </div>

        <div>
          <IncomeTable />
        </div>
        <div>
          <ExpenseTable />
        </div>
      </div>
    </main>
  );
}
