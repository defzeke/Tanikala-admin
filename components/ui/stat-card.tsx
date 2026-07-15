import type { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  pulse?: boolean;
  children?: ReactNode;
}

export function StatCard({ icon, label, value, trend, trendUp, pulse, children }: StatCardProps) {
  return (
    <div className="flex flex-col gap-sm rounded-xl bg-surface-container-lowest p-md border border-outline-variant">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-sm rounded-lg bg-primary-container/20 p-xs text-primary">
          {icon}
        </div>
        {trend && (
          <span
            className={`flex items-center gap-xs rounded-full px-sm py-0.5 text-label-md font-semibold ${
              trendUp
                ? "bg-secondary-container text-on-secondary-container"
                : "bg-error-container text-on-error-container"
            }`}
          >
            {trend}
          </span>
        )}
        {pulse && (
          <span className="flex items-center gap-xs rounded-full bg-secondary-container px-sm py-0.5 text-label-md font-semibold text-on-secondary-container">
            <span className="size-1.5 rounded-full bg-current animate-pulse" />
            Live
          </span>
        )}
      </div>
      <span className="text-body-sm font-medium text-on-surface-variant uppercase tracking-wider">
        {label}
      </span>
      <span className="text-display-lg font-bold text-on-surface">{value}</span>
      {children}
    </div>
  );
}
