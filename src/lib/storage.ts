import { Expense } from "@/types/expense";
import { SAMPLE_EXPENSES } from "./sample-data";

const STORAGE_KEY = "pf-dashboard-expenses";

const isBrowser = () => typeof window !== "undefined";

export const loadExpenses = (): Expense[] => {
  if (!isBrowser()) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Expense[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveExpenses = (expenses: Expense[]) => {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch {
    // swallow storage errors to keep UI responsive
  }
};

export const hydrateExpenses = (): Expense[] => {
  const existing = loadExpenses();
  if (existing.length) return existing;
  saveExpenses(SAMPLE_EXPENSES);
  return SAMPLE_EXPENSES;
};

