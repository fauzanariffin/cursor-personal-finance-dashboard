import { Expense } from "@/types/expense";

const today = new Date();

const daysAgo = (days: number) => {
  const copy = new Date(today);
  copy.setDate(copy.getDate() - days);
  return copy.toISOString().substring(0, 10);
};

export const SAMPLE_EXPENSES: Expense[] = [
  {
    id: "seed-1",
    category: "Housing",
    amount: 1450,
    date: daysAgo(5),
    notes: "Monthly rent",
  },
  {
    id: "seed-2",
    category: "Food",
    amount: 82.35,
    date: daysAgo(1),
    notes: "Dinner with friends",
  },
  {
    id: "seed-3",
    category: "Transportation",
    amount: 45.2,
    date: daysAgo(2),
    notes: "Weekly metro pass",
  },
  {
    id: "seed-4",
    category: "Entertainment",
    amount: 27.99,
    date: daysAgo(8),
    notes: "Streaming subscriptions",
  },
  {
    id: "seed-5",
    category: "Healthcare",
    amount: 120,
    date: daysAgo(14),
    notes: "Dental checkup",
  },
  {
    id: "seed-6",
    category: "Travel",
    amount: 320.5,
    date: daysAgo(20),
    notes: "Weekend getaway",
  },
  {
    id: "seed-7",
    category: "Utilities",
    amount: 210.75,
    date: daysAgo(6),
    notes: "Electric + water",
  },
  {
    id: "seed-8",
    category: "Education",
    amount: 60,
    date: daysAgo(10),
    notes: "Online course",
  },
  {
    id: "seed-9",
    category: "Shopping",
    amount: 95.4,
    date: daysAgo(3),
    notes: "Wardrobe refresh",
  },
  {
    id: "seed-10",
    category: "Other",
    amount: 35,
    date: daysAgo(4),
    notes: "Charity donation",
  },
];

