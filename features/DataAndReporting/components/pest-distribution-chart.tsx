"use client";

import { Bar } from "react-chartjs-2";
import { ChevronDown } from "lucide-react";
import "./chart-setup";

const labels = ["North", "South", "East", "West"];

const data = {
  labels,
  datasets: [
    {
      label: "Locusts",
      data: [18, 12, 9, 15],
      backgroundColor: "#00450d",
      borderRadius: 4,
    },
    {
      label: "Armyworm",
      data: [14, 8, 16, 10],
      backgroundColor: "#91f78e",
      borderRadius: 4,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "bottom" as const,
      labels: { usePointStyle: true, boxWidth: 8, padding: 16 },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: { color: "rgba(0,0,0,0.06)" },
    },
    x: {
      grid: { display: false },
    },
  },
};

export function PestDistributionChart() {
  return (
    <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-md col-span-5">
      <div className="mb-md flex items-center justify-between">
        <span className="text-headline-sm font-bold text-on-surface">Pest Distribution</span>
        <button className="flex items-center gap-xs rounded-lg border border-outline-variant px-sm py-xs text-body-sm text-on-surface hover:bg-surface-container transition-colors cursor-pointer">
          2025
          <ChevronDown size={14} />
        </button>
      </div>
      <div className="h-[240px]">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
