import { eachDayOfInterval, endOfMonth, format, startOfMonth, subMonths } from "date-fns";
import { Expense } from "@/types/expense";

const asDate = (iso: string) => new Date(iso);

const isSameMonth = (iso: string, reference: Date) => {
  const date = asDate(iso);
  return (
    date.getMonth() === reference.getMonth() &&
    date.getFullYear() === reference.getFullYear()
  );
};

export const getMonthlyTotal = (expenses: Expense[], reference = new Date()) =>
  expenses
    .filter((expense) => isSameMonth(expense.date, reference))
    .reduce((sum, expense) => sum + expense.amount, 0);

export const getAverageDailySpend = (
  expenses: Expense[],
  reference = new Date(),
) => {
  const start = startOfMonth(reference);
  const today = reference;
  const daysElapsed = eachDayOfInterval({ start, end: today }).length;
  if (!daysElapsed) return 0;
  return getMonthlyTotal(expenses, reference) / daysElapsed;
};

export const getTopCategory = (expenses: Expense[], reference = new Date()) => {
  const totals = expenses
    .filter((expense) => isSameMonth(expense.date, reference))
    .reduce<Record<string, number>>((acc, expense) => {
      acc[expense.category] = (acc[expense.category] ?? 0) + expense.amount;
      return acc;
    }, {});

  return Object.entries(totals).sort((a, b) => b[1] - a[1])[0];
};

export const getCategoryBreakdown = (expenses: Expense[]) => {
  return expenses.reduce<Record<string, number>>((acc, expense) => {
    acc[expense.category] = (acc[expense.category] ?? 0) + expense.amount;
    return acc;
  }, {});
};

export const getMonthlyTrend = (expenses: Expense[], months = 6) => {
  return Array.from({ length: months })
    .map((_, index) => {
      const reference = subMonths(new Date(), months - index - 1);
      const total = expenses
        .filter((expense) => isSameMonth(expense.date, reference))
        .reduce((sum, expense) => sum + expense.amount, 0);
      const daysInMonth = endOfMonth(reference).getDate();
      return {
        month: format(reference, "MMM"),
        total,
        days: daysInMonth,
      };
    });
};

