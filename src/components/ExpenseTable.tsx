"use client";

import { Expense } from "@/types/expense";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { CATEGORY_COLORS } from "@/lib/constants";

type SortKey = "date" | "category" | "amount";

type Props = {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
  sortKey: SortKey;
  direction: "asc" | "desc";
  toggleSort: (key: SortKey) => void;
};

const headers: { label: string; key: SortKey }[] = [
  { label: "Date", key: "date" },
  { label: "Category", key: "category" },
  { label: "Amount", key: "amount" },
];

export const ExpenseTable = ({
  expenses,
  onEdit,
  onDelete,
  sortKey,
  direction,
  toggleSort,
}: Props) => {
  const emptyState = expenses.length === 0;

  return (
    <div className="rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-100 backdrop-blur-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Expenses</h3>
        <span className="text-sm text-slate-500">{expenses.length} items</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="text-xs uppercase tracking-wide text-slate-500">
              {headers.map((header) => (
                <th
                  key={header.key}
                  className="cursor-pointer pb-2"
                  onClick={() => toggleSort(header.key)}
                >
                  <div className="inline-flex items-center gap-1">
                    {header.label}
                    {sortKey === header.key && (
                      <span aria-hidden="true">{direction === "asc" ? "↑" : "↓"}</span>
                    )}
                  </div>
                </th>
              ))}
              <th className="pb-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {emptyState ? (
              <tr>
                <td colSpan={4} className="py-6 text-center text-slate-500">
                  No expenses yet. Add your first record above.
                </td>
              </tr>
            ) : (
              expenses.map((expense) => (
                <tr key={expense.id} className="text-slate-700">
                  <td className="py-3">{formatDate(expense.date)}</td>
                  <td className="py-3">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: CATEGORY_COLORS[expense.category] }}
                      />
                      {expense.category}
                    </span>
                    {expense.notes && (
                      <p className="text-xs text-slate-400">{expense.notes}</p>
                    )}
                  </td>
                  <td className="py-3 font-semibold text-slate-900">
                    {formatCurrency(expense.amount)}
                  </td>
                  <td className="py-3 text-right text-xs font-medium">
                    <button
                      className="rounded-full px-3 py-1 text-indigo-500 hover:bg-indigo-50"
                      onClick={() => onEdit(expense)}
                    >
                      Edit
                    </button>
                    <button
                      className="rounded-full px-3 py-1 text-rose-500 hover:bg-rose-50"
                      onClick={() => onDelete(expense.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

