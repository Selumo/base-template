import * as React from "react";
import { cn } from "@/shared/lib/cn";

export interface DataTableColumn<T> {
  key: keyof T | string;
  header: string;
  render?: (row: T) => React.ReactNode;
  className?: string;
}

export interface DataTableProps<T extends { id: string | number }> {
  columns: DataTableColumn<T>[];
  data: T[];
  className?: string;
}

/** Dice UI / Shadcn 스타일 경량 데이터 테이블 */
export function DataTable<T extends { id: string | number }>({
  columns,
  data,
  className,
}: DataTableProps<T>) {
  return (
    <div
      className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)}
    >
      <table className="w-full border-collapse text-left text-sm">
        <thead className="border-b border-border bg-muted/50 text-xs uppercase text-muted-foreground">
          <tr>
            {columns.map((col) => (
              <th key={String(col.key)} className={cn("px-4 py-3 font-medium", col.className)}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {data.map((row) => (
            <tr key={row.id} className="transition-colors hover:bg-muted/30">
              {columns.map((col) => (
                <td
                  key={String(col.key)}
                  className={cn("px-4 py-3.5 text-foreground", col.className)}
                >
                  {col.render ? col.render(row) : String(row[col.key as keyof T] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
