"use client";

import React from "react";
import dynamic from "next/dynamic";
import { BudgetPieProps } from "../../model/types";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

// Мінімальний тип контексту, який нам реально потрібен
type FormatterCtx = {
  seriesIndex: number;
};

const CategoryDonutChart = ({ title = "My categories", categories }: BudgetPieProps) => {
  const series = categories.map((c) => c.amount);
  const labels = categories.map((c) => c.label);

  const colors =
    categories.some((c) => c.color)
      ? categories.map((c) => c.color ?? "#3b82f6")
      : ["#22c55e", "#ef4444", "#eab308", "#3b82f6", "#a855f7", "#14b8a6"];

  const options: ApexCharts.ApexOptions = {
    chart: {
      type: "donut",
      toolbar: { show: false },
    },
    labels,
    colors,
    legend: {
      position: "right",
      labels: { colors: "#fff" },
    },
    // відсотки на самих секторах
    dataLabels: {
      enabled: true,
      formatter: (_val: number, opts?: unknown) => {
        const idx =
          (opts as FormatterCtx | undefined)?.seriesIndex ?? 0;

        const pct = categories[idx]?.percent ?? 0;
        return `${pct.toFixed(0)}%`;
      },
    },
    tooltip: {
      y: {
        formatter: (val: number, opts?: unknown) => {
          const idx =
            (opts as FormatterCtx | undefined)?.seriesIndex ?? 0;

          const pct = categories[idx]?.percent ?? 0;
          const amount = Number.isFinite(val) ? val : 0;

          const money = amount.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
          });

          return `${money} • ${pct.toFixed(1)}%`;
        },
      },
    },
    stroke: {
      width: 1,
      colors: ["#0f172a"],
    },
    plotOptions: {
      pie: {
        donut: {
          size: "62%",
          labels: {
            show: true,
            name: {
              show: true,
              color: "#fff",
              // val тут — назва активної серії або "Total"
              formatter: (val: string) =>
                val && val.length > 0 ? val : "Total",
            },
            value: {
              show: true,
              color: "#fff",
              // val тут — числове значення (total або значення сектора)
              formatter: (val: string) => {
                const num = Number(val);

                if (!Number.isFinite(num) || num <= 0) {
                  return "0%";
                }

                // шукаємо категорію з таким amount
                const item = categories.find(
                  (c) => Math.abs(c.amount - num) < 1e-6
                );

                // якщо не знайшли — це total -> 100%
                if (!item) return "100%";

                return `${item.percent.toFixed(1)}%`;
              },
            },
            total: {
              show: true,
              showAlways: false, // при ховері центр оновлюється на name+value
              label: "Total",
              color: "#fff",
              formatter: () => "100%",
            },
          },
        },
      },
    },
  };

  return (
    <div className="w-full max-w-3xl rounded-2xl">
      <h3 className="mb-4 text-lg font-semibold text-white">{title}</h3>
      <Chart options={options} series={series} type="donut" height={320} />
    </div>
  );
};

export default CategoryDonutChart;
