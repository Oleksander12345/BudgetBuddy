//  src\features\auth\register\model\types.ts
import type {
  UseFormRegister,
  FieldErrors,
} from "react-hook-form";
import { ChangeFormValues } from "./schema";

export type ChartItem = { label: string; amount: number; percent: number; color?: string; };


export type ProfileViewProps = {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;

  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  register: UseFormRegister<ChangeFormValues>;
  errors: FieldErrors<ChangeFormValues>;
  isSaving: boolean;

  expensesChart: ChartItem[];
  incomesChart: ChartItem[];
  activeChart: "expenses" | "incomes";
  onActiveChartChange: (v: "expenses" | "incomes") => void;
  onAddCategory: (p: { name: string; kind: "INCOME" | "EXPENSE" }) => Promise<void> | void;
addCategoryLoading?: boolean;
addCategoryError?: string;
};


export type BudgetPieProps = {
  title?: string;
  categories: ChartItem[];
};

export type NewCategoryPayload = {
  name: string;
  kind: "INCOME" | "EXPENSE";
};

export type AddCategoryProps = {
  open: boolean;
  onClose: () => void;
  onSave?: (payload: NewCategoryPayload) => void | Promise<void>;
  isSubmitting?: boolean;     // показати лоадінг, заблокувати інпути/кнопки
  errorMessage?: string;      // текст помилки з мутації (наприклад 409)
};

