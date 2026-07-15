import type { ReactNode } from "react";

interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
}

export function DataTable<T>({ columns, data, keyExtractor }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-xl border border-outline-variant">
      <table className="w-full text-left text-body-sm min-w-[640px]">
        <thead>
          <tr className="bg-surface-container-high">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-md py-sm font-semibold text-on-surface-variant ${col.className ?? ""}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant">
          {data.map((row) => (
            <tr key={keyExtractor(row)} className="hover:bg-surface-container-low transition-colors">
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-md py-sm ${col.className ?? ""}`}
                >
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
