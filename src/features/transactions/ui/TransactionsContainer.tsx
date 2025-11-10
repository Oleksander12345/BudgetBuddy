"use client";

import * as React from "react";
import TransactionsView from "./TransactionsView";
import {
  useIncomeTransactions,
  useExpenseTransactions,
} from "../lib/hooks"; // ← ті, що ми обговорювали
import { exportTransactionsToXlsx } from "../lib/export";

const CATEGORY_OPTIONS = ["All", "Groceries", "Rent", "Entertainment", "Transport", "Other"];
const RANGE_OPTIONS = ["All time", "This week", "This month", "Last 30 days", "Q1", "Q2", "Q3", "Q4"];

export default function TransactionsContainer() {
  // тут тримаємо весь стан
  const [category, setCategory] = React.useState<string | null>("All");
  const [range, setRange] = React.useState<string | null>("This month");
  const [q, setQ] = React.useState("");

  // дані з бекенду
  const incomesQuery = useIncomeTransactions({
    q,
    category,
    range,
    limit: 50,
  });

  const expensesQuery = useExpenseTransactions({
    q,
    category,
    range,
    limit: 50,
  });

  // експорт — теж тут
  const onExport = () => {
  exportTransactionsToXlsx(
    incomesQuery.data ?? [],
    expensesQuery.data ?? [],
    "transactions.xlsx"
  );
};

  return (
    <TransactionsView
      categories={CATEGORY_OPTIONS}
      ranges={RANGE_OPTIONS}
      // стейт + сеттери
      category={category}
      onCategoryChange={setCategory}
      range={range}
      onRangeChange={setRange}
      q={q}
      onQueryChange={setQ}
      onExport={onExport}
      // дані
      incomes={incomesQuery.data ?? []}
      incomesLoading={incomesQuery.isLoading}
      incomesError={incomesQuery.isError ? incomesQuery.error : null}
      expenses={expensesQuery.data ?? []}
      expensesLoading={expensesQuery.isLoading}
      expensesError={expensesQuery.isError ? expensesQuery.error : null}
    />
  );
}
