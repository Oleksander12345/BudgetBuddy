// src/features/transactions/lib/export-to-xlsx.ts
import * as XLSX from "xlsx";
import type { TransactionResponse } from "@/features/dashboard/model/types";

export function exportTransactionsToXlsx(
  incomes: TransactionResponse[],
  expenses: TransactionResponse[],
  filename = "transactions.xlsx"
) {
  const incomeRows = incomes.map((tx) => ({
    Type: "INCOME",
    Date: new Date(tx.date).toISOString().slice(0, 10),
    Category: tx.category?.name ?? "",
    Note: tx.note ?? "",
    Amount: typeof tx.amount === "string" ? Number(tx.amount) : tx.amount,
  }));

  const expenseRows = expenses.map((tx) => ({
    Type: "EXPENSE",
    Date: new Date(tx.date).toISOString().slice(0, 10),
    Category: tx.category?.name ?? "",
    Note: tx.note ?? "",
    Amount: typeof tx.amount === "string" ? Number(tx.amount) : tx.amount,
  }));

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet([...incomeRows, ...expenseRows]);

  XLSX.utils.book_append_sheet(wb, ws, "Transactions");
  XLSX.writeFile(wb, filename);
}
