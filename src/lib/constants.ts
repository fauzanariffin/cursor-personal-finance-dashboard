import { ExpenseCategory } from "@/types/expense";

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  "Housing",
  "Food",
  "Transportation",
  "Utilities",
  "Entertainment",
  "Travel",
  "Healthcare",
  "Shopping",
  "Education",
  "Other",
];

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Housing: "#94a3b8",
  Food: "#f59e0b",
  Transportation: "#60a5fa",
  Utilities: "#34d399",
  Entertainment: "#f472b6",
  Travel: "#818cf8",
  Healthcare: "#f87171",
  Shopping: "#c084fc",
  Education: "#38bdf8",
  Other: "#a5b4fc",
};

