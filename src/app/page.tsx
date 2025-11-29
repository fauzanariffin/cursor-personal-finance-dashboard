"use client";

import { AddExpenseForm } from "@/components/AddExpenseForm";
import { ExpenseCharts } from "@/components/ExpenseCharts";
import { ExpenseTable } from "@/components/ExpenseTable";
import { SummaryCards } from "@/components/SummaryCards";
import { useExpenses } from "@/hooks/useExpenses";

export default function Home() {
  const {
    expenses,
    rawExpenses,
    addExpense,
    updateExpense,
    deleteExpense,
    toggleSort,
    sortKey,
    direction,
    editingId,
    setEditingId,
    isReady,
  } = useExpenses();

  const editingExpense = editingId
    ? rawExpenses.find((expense) => expense.id === editingId)
    : null;

  if (!isReady) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-25">
        <p className="text-sm text-slate-500">Loading your dashboard…</p>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 px-4 py-10 md:px-6 lg:py-16">
      <header className="flex flex-col gap-2">
        <p className="text-sm font-medium uppercase tracking-wide text-indigo-500">
          Personal finance
        </p>
        <h1 className="text-3xl font-semibold text-slate-900 md:text-4xl">
          Your spending snapshot
        </h1>
        <p className="text-base text-slate-500">
          Track expenses, visualize trends, and keep daily habits on pace.
        </p>
      </header>

      <SummaryCards expenses={rawExpenses} />
      <ExpenseCharts expenses={rawExpenses} />

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <ExpenseTable
          expenses={expenses}
          onEdit={(expense) => setEditingId(expense.id)}
          onDelete={deleteExpense}
          sortKey={sortKey}
          direction={direction}
          toggleSort={toggleSort}
        />
        <AddExpenseForm
          onAdd={addExpense}
          onUpdate={updateExpense}
          editingExpense={editingExpense}
          clearEditing={() => setEditingId(null)}
        />
      </section>
    </main>
  );
}
