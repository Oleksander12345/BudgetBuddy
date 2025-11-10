"use client";

import * as React from "react";
import { Search } from "lucide-react";
import IncomesTable from "./table/IncomeTable";
import ExpenseTable from "./table/ExpenseTable";
import { DarkCombobox } from "@/shared/ui/DarkCombobox";
import type { TransactionResponse } from "@/features/dashboard/model/types";

type Props = {
  categories: string[];
  ranges: string[];
  category: string | null;
  onCategoryChange: (v: string | null) => void;
  range: string | null;
  onRangeChange: (v: string | null) => void;
  q: string;
  onQueryChange: (v: string) => void;
  onExport: () => void;

  incomes: TransactionResponse[];
  incomesLoading: boolean;
  incomesError: unknown;

  expenses: TransactionResponse[];
  expensesLoading: boolean;
  expensesError: unknown;
};

export default function TransactionsView({
  categories,
  ranges,
  category,
  onCategoryChange,
  range,
  onRangeChange,
  q,
  onQueryChange,
  onExport,
  incomes,
  incomesLoading,
  incomesError,
  expenses,
  expensesLoading,
  expensesError,
}: Props) {
  return (
    <main className="p-4 text-white/90">
      {/* Top filters bar */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        {/* Category */}
        <div className="w-48">
          <DarkCombobox
            label={undefined}
            items={categories}
            value={category}
            onChange={onCategoryChange}
          />
        </div>

        {/* Date range */}
        <div className="w-56">
          <DarkCombobox
            label={undefined}
            items={ranges}
            value={range}
            onChange={onRangeChange}
          />
        </div>

        {/* Search */}
        <div className="min-w-[280px] flex-1">
          <label className="sr-only">Search by description</label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/45">
              <Search className="size-4" />
            </span>
            <input
              value={q}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search by description"
              className="h-12 w-full rounded-xl border border-white/10 bg-white/3 pl-10 pr-4 text-white/90 outline-none ring-1 ring-white/10 placeholder:text-white/40 focus:border-white/15 focus:ring-white/20"
            />
          </div>
        </div>

        {/* Export */}
        <button
          type="button"
          onClick={onExport}
          className="h-12 shrink-0 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-emerald-400"
        >
          Export CSV
        </button>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section>
          {incomesLoading ? (
            <p className="text-sm text-white/50">Loading incomes...</p>
          ) : incomesError ? (
            <p className="text-sm text-red-400">Failed to load incomes</p>
          ) : (
            <IncomesTable rows={incomes} />
          )}
        </section>
        <section>
          {expensesLoading ? (
            <p className="text-sm text-white/50">Loading expenses...</p>
          ) : expensesError ? (
            <p className="text-sm text-red-400">Failed to load expenses</p>
          ) : (
            <ExpenseTable rows={expenses} />
          )}
        </section>
      </div>
    </main>
  );
}
