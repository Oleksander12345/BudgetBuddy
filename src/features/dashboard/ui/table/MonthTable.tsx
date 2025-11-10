"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";
// <-- імпорт твоїх даних
import { useIncomesQuery, useExpensesQuery } from "../../lib/hooks"; // або useIncomesQuery

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const MONTH_LABELS = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"] as const;
type MonthTableProps = {
  mode: "income" | "expense";
};
export default function MonthTable({mode}: MonthTableProps) {
  const { data, isLoading, isError } =
  // eslint-disable-next-line react-hooks/rules-of-hooks
  mode === "income" ? useIncomesQuery() : useExpensesQuery();

  const monthly = React.useMemo(() => {
    const arr = Array(12).fill(0) as number[];

    if (!data) return arr;

    for (const tx of data) {
      const d = new Date(tx.date);
      const month = d.getMonth(); // 0..11
      const amount = typeof tx.amount === "string" ? Number(tx.amount) : tx.amount;
      if (!Number.isNaN(amount)) {
        arr[month] += amount;
      }
    }
    return arr;
  }, [data]);

  const totalUsd = monthly.reduce((a, b) => a + b, 0);

  const activeIndex = monthly.reduce(
    (maxIdx, val, idx, arr) => (val > arr[maxIdx] ? idx : maxIdx),
    0
  );

  const dim = "rgba(255,255,255,0.14)";
  const activeColor = mode === "income" ? "#7DFF7A" : "#F43F5E";
  const colors = MONTH_LABELS.map((_, i) => (i === activeIndex ? activeColor : dim));

  const maxVal = Math.max(...monthly, 0);
  const yMax = Math.ceil((maxVal + 200) / 1000) * 1000 || 1000;

  const series = [{ name: "Income", data: monthly }];

  const options: ApexOptions = {
    chart: {
      type: "bar",
      background: "transparent",
      toolbar: { show: false },
      foreColor: "#9CA3AF",
      redrawOnWindowResize: true,
    },
    theme: { mode: "dark" },
    grid: { show: false },
    legend: { show: false },
    plotOptions: {
      bar: {
        columnWidth: "85%",
        borderRadius: 12,
        distributed: true,
        dataLabels: { position: "top" },
      },
    },
    stroke: { show: false },
    colors,
    dataLabels: {
      enabled: true,
      offsetY: 14,
      style: { fontSize: "20px", fontWeight: 700, colors: ["#fff"] },
      formatter: (val: number, opts?: { dataPointIndex: number }) =>
        opts?.dataPointIndex === activeIndex ? `$${val.toFixed(0)}` : "",
    },
    tooltip: {
      theme: "dark",
      x: { formatter: (val: number) => MONTH_LABELS[val] ?? String(val) },
      y: { formatter: (v: number) => `$${v.toLocaleString("en-US")}` },
      marker: { show: false },
    },
    xaxis: {
      categories: [...MONTH_LABELS],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: Array(MONTH_LABELS.length).fill("#9CA3AF") as string[] } },
    },
    yaxis: {
      min: 0,
      max: yMax,
      labels: {
        formatter: (v: number) => (v === 0 ? "0" : `$${v / 1000}k`),
        style: { colors: ["#9CA3AF"] },
      },
    },
    states: {
      hover: { filter: { type: "lighten" } },
      active: { filter: { type: "none" } },
    },
  };

  return (
    <div className="rounded-2xl p-6">
      <div className="mb-4">
        <h3 className="text-zinc-300 text-base">Balance &amp; Budget</h3>
        <div className="mt-1 text-4xl font-semibold text-white">
          {totalUsd.toLocaleString("en-US", { style: "currency", currency: "USD" })}
        </div>
      </div>

      <div className="h-[30dvh]">
        {isLoading ? (
          <p className="text-sm text-white/50">Loading chart...</p>
        ) : isError ? (
          <p className="text-sm text-red-400">Failed to load data</p>
        ) : (
          <ReactApexChart
            type="bar"
            height="100%"
            width="100%"
            options={options}
            series={series}
          />
        )}
      </div>
    </div>
  );
}
