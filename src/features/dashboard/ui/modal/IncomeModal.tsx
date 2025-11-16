"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { DarkCombobox } from "@/shared/ui/DarkCombobox";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type IncomeFormValues, incomeSchema } from "../../model/schema";
import { useIncomeMutation, makeIncomeOnSubmit } from "../../lib/hooks";

type Props = {
  open: boolean;
  onClose: () => void;
};

const CATEGORY_ITEMS = [
  { label: "Groceries", value: "groceries" },
  { label: "Rent", value: "rent" },
  { label: "Entertainment", value: "entertainment" },
  { label: "Transport", value: "transport" },
  { label: "Other", value: "other" },
];

export default function IncomeModal({ open, onClose }: Props) {
  const { mutateAsync } = useIncomeMutation();
  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors },
  } = useForm<IncomeFormValues>({
    resolver: zodResolver(incomeSchema),
    mode: "onChange",
    defaultValues: { description: "", category: "groceries", amount: 0 }
  })
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open || !mounted) return null;

  const onSubmit = makeIncomeOnSubmit(mutateAsync, setError, () => {
    console.log('transucction was added successfully');
    onClose();
  })


  const content = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-expense-title"
      className="fixed inset-0 z-70 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

      <div
        className="relative z-71 w-full max-w-3xl rounded-3xl border border-white/10 bg-[linear-gradient(180deg,#0b0d10_0%,#0b0d10_85%,#0a0c0f_100%)] p-8 text-white shadow-2xl ring-1 ring-white/5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-8 flex items-start justify-between">
          <h2 id="add-expense-title" className="text-4xl font-semibold tracking-tight text-white/90">
            Add income
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-xl p-2 text-white/60 hover:bg-white/5 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/20"
          >
            <X className="size-6" />
          </button>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-white/60">Description</label>
            <input
              {...register('description')}
              type="text"
              placeholder="Enter description"
              className="h-12 w-full rounded-xl border border-white/10 bg-white/3 px-4 text-white/90 outline-none ring-1 ring-white/10 placeholder:text-white/35 focus:border-white/15 focus:ring-white/20"
            />
            {errors.description && (
              <p className="text-xs text-red-400">{errors.description.message}</p>
            )}
          </div>

          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <DarkCombobox
                label="Category"
                // DarkCombobox у нас приймає масив строк → з нього дістаємо тільки label
                items={CATEGORY_ITEMS.map((c) => c.label)}
                // value — це зараз строка типу "groceries", потрібно показати label
                value={
                  CATEGORY_ITEMS.find((c) => c.value === field.value)?.label ?? "Groceries"
                }
                onChange={(label) => {
                  const found = CATEGORY_ITEMS.find((c) => c.label === label);
                  field.onChange(found ? found.value : "groceries");
                }}
              />
            )}
          />
          {errors.category && (
            <p className="text-xs text-red-400">{errors.category.message}</p>
          )}

          <div className="mt-2 flex items-end justify-between gap-4">
            <div className="flex-1 space-y-2">
              <label className="block text-sm font-medium text-white/60">Amount</label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 select-none text-white/45">
                  $
                </span>
                <input
                  {...register('amount', { valueAsNumber: true })}
                  type="text"
                  placeholder="120.00"
                  className="h-12 w-full rounded-xl border border-white/10 bg-white/3 pl-8 pr-4 text-white/90 outline-none ring-1 ring-white/10 placeholder:text-white/35 focus:border-white/15 focus:ring-white/20"
                />
                {errors.amount && (
                  <p className="text-xs text-red-400">{errors.amount.message}</p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="h-12 shrink-0 rounded-xl bg-emerald-500 px-6 text-base font-semibold hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              Add income
            </button>
          </div>
        </form>

        <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/10" />
      </div>
    </div>
  );

  return createPortal(content, document.body);
}
