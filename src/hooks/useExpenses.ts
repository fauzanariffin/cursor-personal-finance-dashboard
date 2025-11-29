import { startTransition, useCallback, useEffect, useMemo, useState } from "react";
import { Expense, ExpenseInput } from "@/types/expense";
import { hydrateExpenses, saveExpenses } from "@/lib/storage";

type SortKey = "date" | "category" | "amount";

const generateId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2, 10);

export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [direction, setDirection] = useState<"asc" | "desc">("desc");
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    startTransition(() => {
      const seeded = hydrateExpenses();
      setExpenses(seeded);
      setIsReady(true);
    });
  }, []);

  useEffect(() => {
    if (isReady) {
      saveExpenses(expenses);
    }
  }, [expenses, isReady]);

  const sortedExpenses = useMemo(() => {
    return [...expenses].sort((a, b) => {
      let comparison = 0;
      if (sortKey === "amount") {
        comparison = a.amount - b.amount;
      } else if (sortKey === "date") {
        comparison =
          new Date(a.date).getTime() - new Date(b.date).getTime();
      } else {
        comparison = a.category.localeCompare(b.category);
      }
      return direction === "asc" ? comparison : -comparison;
    });
  }, [expenses, sortKey, direction]);

  const toggleSort = useCallback(
    (key: SortKey) => {
      if (key === sortKey) {
        setDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      } else {
        setSortKey(key);
        setDirection(key === "amount" ? "desc" : "asc");
      }
    },
    [sortKey],
  );

  const addExpense = useCallback((payload: ExpenseInput) => {
    setExpenses((prev) => [
      {
        id: generateId(),
        ...payload,
      },
      ...prev,
    ]);
  }, []);

  const updateExpense = useCallback(
    (id: string, payload: ExpenseInput) => {
      setExpenses((prev) =>
        prev.map((expense) => (expense.id === id ? { id, ...payload } : expense)),
      );
    },
    [],
  );

  const deleteExpense = useCallback((id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  }, []);

  return {
    expenses: sortedExpenses,
    rawExpenses: expenses,
    addExpense,
    updateExpense,
    deleteExpense,
    toggleSort,
    sortKey,
    direction,
    editingId,
    setEditingId,
    isReady,
  };
};

