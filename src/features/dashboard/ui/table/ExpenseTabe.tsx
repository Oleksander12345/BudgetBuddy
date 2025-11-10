"use client";

import * as React from "react";
import { Briefcase, Gift, ShoppingCart, HomeIcon, Wallet, Car } from "lucide-react";
import { useExpensesQuery } from "../../lib/hooks";

function formatMoney(input: string | number) {
  const num = typeof input === "string" ? Number(input) : input;
  if (Number.isNaN(num)) return "$0.00";
  return num.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
  });
}

function iconByCategory(name?: string) {
  switch (name) {
    case "groceries":
      return <ShoppingCart className="size-5" aria-hidden="true" />;
    case "rent":
      return <HomeIcon className="size-5" aria-hidden="true" />; // якщо є
    case "entertainment":
      return <Gift className="size-5" aria-hidden="true" />;
    case "transport":
      return <Car className="size-5" aria-hidden="true" />;
    case "other":
      return <Wallet className="size-5" aria-hidden="true" />;
    default:
      return <Briefcase className="size-5" aria-hidden="true" />;
  }
}


export default function ExpenseTable() {
  const { data, isLoading, isError, error } = useExpensesQuery();

  return (
    <div className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#0b0d10_0%,#0b0d10_80%,#0a0c0f_100%)] p-4 text-white/90 shadow-lg">
      <h2 className="mb-3 text-lg font-semibold tracking-tight text-white">Recent Expenses</h2>
      {isLoading ? (
        <p className="text-sm text-white/50">Loading...</p>
      ) : isError ? (
        <p className="text-sm text-red-400">
          {(error as Error).message ?? "Failed to load income"}
        </p>
      ) : !data || data.length === 0 ? (
        <p className="text-sm text-white/40">No income yet</p>
      ) : (
        <table className="w-full table-fixed">
          <tbody>
            {data.map((tx) => (
              <tr key={tx.id} className="h-14 border-b border-white/5 last:border-0">
                <td className="w-12 align-middle">
                  <div className="grid size-10 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 text-white/60">
                    {iconByCategory(tx.category?.name)}
                  </div>
                </td>
                <td className="align-middle">
                  <div className="leading-tight">
                    <p className="text-[15px] font-medium text-white">
                      {tx.note && tx.note.trim().length > 0 ? tx.note : "Income"}
                    </p>
                    <p className="text-xs text-white/45">{formatDate(tx.date)}</p>
                  </div>
                </td>
                <td className="w-28 align-middle text-right text-[15px] font-medium tabular-nums text-white">
                  {formatMoney(tx.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      
    </div>
  );
}
