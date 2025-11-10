"use client";

import * as React from "react";
import type { TransactionResponse } from "@/features/dashboard/model/types";

type Props = {
  rows: TransactionResponse[];
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function formatMoney(val: string | number) {
  const num = typeof val === "string" ? Number(val) : val;
  if (Number.isNaN(num)) return "$0.00";
  return num.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export default function IncomesTable({ rows }: Props) {
  return (
    <section className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#0b0d10_0%,#0b0d10_85%,#0a0c0f_100%)] p-4 text-white/90 shadow-lg">
      <h2 className="mb-3 text-lg font-semibold text-white">Incomes</h2>

      <div className="overflow-hidden rounded-xl ring-1 ring-white/5">
        <table className="w-full border-separate border-spacing-0">
          <thead>
            <tr className="bg-white/5">
              <th className="px-4 py-3 text-left text-sm font-medium text-white/60">
                Date
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-white/60">
                Category
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-white/60">
                Description
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-white/60">
                Amount
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-6 text-center text-sm text-white/40"
                >
                  No incomes found
                </td>
              </tr>
            ) : (
              rows.map((tx) => (
                <tr key={tx.id} className="border-t border-white/5">
                  <td className="px-4 py-3 text-[13px] text-white/85">
                    {formatDate(tx.date)}
                  </td>
                  <td className="px-4 py-3 text-[13px] text-white/85">
                    {/* якщо include: { category: true } */}
                    {tx.category?.name ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-[13px] text-white/85">
                    {tx.note && tx.note.trim().length > 0 ? tx.note : "Income"}
                  </td>
                  <td className="px-4 py-3 text-right text-[13px] font-medium text-white">
                    {formatMoney(tx.amount)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
