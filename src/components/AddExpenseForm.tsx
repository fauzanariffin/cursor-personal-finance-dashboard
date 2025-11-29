"use client";

import { startTransition, useEffect, useState } from "react";
import { Expense, ExpenseInput } from "@/types/expense";
import { EXPENSE_CATEGORIES } from "@/lib/constants";

type Props = {
  onAdd: (expense: ExpenseInput) => void;
  onUpdate: (id: string, expense: ExpenseInput) => void;
  editingExpense?: Expense | null;
  clearEditing: () => void;
};

const getDefaultForm = (): ExpenseInput => ({
  category: "Food",
  amount: 0,
  date: new Date().toISOString().substring(0, 10),
  notes: "",
});

export const AddExpenseForm = ({
  onAdd,
  onUpdate,
  editingExpense,
  clearEditing,
}: Props) => {
  const [formState, setFormState] = useState<ExpenseInput>(getDefaultForm);

  useEffect(() => {
    startTransition(() => {
      if (editingExpense) {
        setFormState({
          category: editingExpense.category,
          amount: editingExpense.amount,
          date: editingExpense.date,
          notes: editingExpense.notes ?? "",
        });
      } else {
        setFormState(getDefaultForm());
      }
    });
  }, [editingExpense]);

  const handleChange = (
    field: keyof ExpenseInput,
    value: ExpenseInput[keyof ExpenseInput],
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formState.amount || formState.amount <= 0) return;
    if (editingExpense) {
      onUpdate(editingExpense.id, formState);
    } else {
      onAdd(formState);
    }
    clearEditing();
    setFormState(getDefaultForm());
  };

  const isEditing = Boolean(editingExpense);

  return (
    <div className="rounded-2xl bg-white/70 p-6 shadow-sm ring-1 ring-slate-100 backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">
          {isEditing ? "Edit expense" : "Add new expense"}
        </h3>
        {isEditing && (
          <button
            type="button"
            className="text-sm font-medium text-indigo-500 hover:text-indigo-600"
            onClick={clearEditing}
          >
            Cancel
          </button>
        )}
      </div>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-600">
            Category
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              value={formState.category}
              onChange={(event) =>
                handleChange("category", event.target.value as ExpenseInput["category"])
              }
            >
              {EXPENSE_CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-slate-600">
            Amount
            <input
              type="number"
              min="0"
              step="0.01"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              value={formState.amount}
              onChange={(event) => handleChange("amount", Number(event.target.value))}
              required
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-600">
            Date
            <input
              type="date"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              value={formState.date}
              onChange={(event) => handleChange("date", event.target.value)}
              required
            />
          </label>
          <label className="text-sm font-medium text-slate-600">
            Notes
            <input
              type="text"
              placeholder="Optional"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              value={formState.notes}
              onChange={(event) => handleChange("notes", event.target.value)}
            />
          </label>
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:opacity-90"
        >
          {isEditing ? "Update expense" : "Add expense"}
        </button>
      </form>
    </div>
  );
};

