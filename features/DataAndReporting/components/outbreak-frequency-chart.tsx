"use client";

import { Line } from "react-chartjs-2";
import { ChevronDown } from "lucide-react";
import "./chart-setup";

const labels = ["Spring", "Summer", "Autumn", "Winter"];

const data = {
  labels,
  datasets: [
    {
      label: "Outbreaks",
      data: [12, 28, 18, 6],
      fill: true,
      borderColor: "#00450d",
      backgroundColor: "rgba(0, 69, 13, 0.12)",
      tension: 0.4,
      pointBackgroundColor: "#00450d",
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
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

export function OutbreakFrequencyChart() {
  return (
    <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-md col-span-7">
      <div className="mb-md flex items-center justify-between">
        <span className="text-headline-sm font-bold text-on-surface">Outbreak Frequency</span>
        <button className="flex items-center gap-xs rounded-lg border border-outline-variant px-sm py-xs text-body-sm text-on-surface hover:bg-surface-container transition-colors cursor-pointer">
          2025
          <ChevronDown size={14} />
        </button>
      </div>
      <div className="h-[240px]">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
