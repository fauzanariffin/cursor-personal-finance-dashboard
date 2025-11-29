export type ExpenseCategory =
  | "Housing"
  | "Food"
  | "Transportation"
  | "Utilities"
  | "Entertainment"
  | "Travel"
  | "Healthcare"
  | "Shopping"
  | "Education"
  | "Other";

export interface Expense {
  id: string;
  category: ExpenseCategory;
  amount: number;
  date: string; // ISO string (yyyy-MM-dd)
  notes?: string;
}

export type ExpenseInput = Omit<Expense, "id">;

