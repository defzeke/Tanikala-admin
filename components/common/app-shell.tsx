import type { ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="lg:ml-[280px] ml-0 flex flex-1 flex-col" style={{ minHeight: "100vh" }}>
      <div className="flex-1">{children}</div>
    </div>
  );
}
