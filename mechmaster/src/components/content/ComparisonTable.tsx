"use client";

import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/react";

interface ComparisonTableProps {
  headers: string[];
  rows: string[][];
}

export function ComparisonTable({ headers, rows }: ComparisonTableProps) {
  return (
    <div className="w-full overflow-hidden border border-divider rounded-xl shadow-sm bg-background">
      <Table aria-label="Comparison Table">
        <TableHeader>
          {headers.map((header, idx) => (
            <TableColumn key={idx} className="font-mono text-xs font-bold uppercase tracking-wider bg-default-100 py-3 text-foreground/80">
              {header}
            </TableColumn>
          ))}
        </TableHeader>
        <TableBody>
          {rows.map((row, rowIdx) => (
            <TableRow key={rowIdx} className="border-b border-divider last:border-0 hover:bg-default-50/50 transition-colors">
              {row.map((cell, cellIdx) => (
                <TableCell key={cellIdx} className={`py-4 text-sm ${cellIdx === 0 ? "font-semibold text-foreground/90 font-mono" : "text-default-600 dark:text-default-300"}`}>
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
