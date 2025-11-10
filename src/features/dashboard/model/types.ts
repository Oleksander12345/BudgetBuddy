export type TransactionResponse = {
  id: string;
  userId: string;
  category?: {
    id: string;
    userId: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
  type: "INCOME" | "EXPENSE";
  amount: number;
  date: string;
  note: string | null;
  createdAt: string;
  updatedAt: string;
};


export type DashboardProps = {
  onNewIncome: () => void;
  onNewExpense: () => void;
};