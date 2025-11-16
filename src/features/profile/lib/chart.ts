import { TransactionResponse } from "@/features/dashboard/model/types";
import { ChartItem } from "../model/types";

export function buildChartData(transactions: TransactionResponse[]): ChartItem[] {
  const totals = new Map<string, number>();

  for (const tx of transactions) {
    const catName = tx.category?.name ?? "Other";
    const rawAmount = typeof tx.amount === "string" ? Number(tx.amount) : tx.amount;
    const amount = rawAmount || 0;

    totals.set(catName, (totals.get(catName) ?? 0) + amount);
  }

  const totalAmount = Array.from(totals.values()).reduce(
    (sum, val) => sum + val,
    0
  );

  if (totalAmount === 0) return [];

  return Array.from(totals.entries()).map(([label, amount]) => ({
    label,
    amount,
    percent: (amount / totalAmount) * 100,
  }));
}


export function buildIncomeChartData(incomes: TransactionResponse[]): ChartItem[] {
  const totals = new Map<string, number>();

  for (const tx of incomes) {
    const catName = tx.category?.name ?? "Other";
    const rawAmount = typeof tx.amount === "string" ? Number(tx.amount) : tx.amount;
    const amount = rawAmount || 0;

    totals.set(catName, (totals.get(catName) ?? 0) + amount);
  }

  const totalAmount = Array.from(totals.values()).reduce(
    (sum, val) => sum + val,
    0
  );

  if (totalAmount === 0) return [];

  return Array.from(totals.entries()).map(([label, amount]) => ({
    label,
    amount,
    percent: (amount / totalAmount) * 100,
  }));
}
