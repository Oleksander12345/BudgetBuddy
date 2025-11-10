// src/features/dashboard/ui/DashboardContainer.tsx
"use client";

import React from "react";
import DashboardView from "./DahsboardView";
import ExpenseModal from "./modal/ExpenseModal";
import IncomeModal from "./modal/IncomeModal";

export default function DashboardContainer() {
  const [isIncomeOpen, setIncomeOpen] = React.useState(false);
  const [isExpenseOpen, setExpenseOpen] = React.useState(false);

  return (
    <>
      <DashboardView
        onNewIncome={() => setIncomeOpen(true)}
        onNewExpense={() => setExpenseOpen(true)}
      />

      <IncomeModal open={isIncomeOpen} onClose={() => setIncomeOpen(false)} />
      <ExpenseModal open={isExpenseOpen} onClose={() => setExpenseOpen(false)} />
    </>
  );
}
