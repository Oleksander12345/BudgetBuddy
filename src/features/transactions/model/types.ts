import type { TransactionResponse } from "@/features/dashboard/model/types";

export type TxFilters = {
  q?: string;
  category?: string | null;
  range?: string | null;
  limit?: number;
};

export type ExpenseTableProps = {
  rows: TransactionResponse[];
};

export type IncomesTableProps = {
  rows: TransactionResponse[];
};