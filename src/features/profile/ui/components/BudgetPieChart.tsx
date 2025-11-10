"use client";

import React from "react";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

type CategoryStat = {
  label: string;
  amount: number;
  color?: string;
};

type BudgetPieProps = {
  title?: string;
  categories: CategoryStat[];
};

export default function BudgetPieChart({
  title = "My categories",
  categories,
}: BudgetPieProps) {
  const series = categories.map((c) => c.amount);
  const labels = categories.map((c) => c.label);
  const total = series.reduce((s, n) => s + n, 0);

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
    // підписи на секторах → у відсотках
    dataLabels: {
      enabled: true,
      formatter: (val: number) => `${val.toFixed(0)}%`,
    },
    tooltip: {
      y: {
        formatter: (val: number, opt) => {
          // val тут = сире значення (наприклад 2)
          const pct = total ? (val / total) * 100 : 0;
          return `${pct.toFixed(1)}%`;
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
            },
            value: {
              show: true,
              color: "#fff",
              formatter: () => "100%", // всередині буде 100%
            },
            total: {
              show: true,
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
}
