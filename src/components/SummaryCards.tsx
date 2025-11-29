import { Expense } from "@/types/expense";
import {
  getAverageDailySpend,
  getMonthlyTotal,
  getTopCategory,
} from "@/lib/stats";
import { formatCurrency } from "@/lib/formatters";

type Props = {
  expenses: Expense[];
};

const cards = [
  { label: "Spent this month" },
  { label: "Top category" },
  { label: "Avg daily spend" },
];

export const SummaryCards = ({ expenses }: Props) => {
  const total = getMonthlyTotal(expenses);
  const topCategory = getTopCategory(expenses);
  const avgDaily = getAverageDailySpend(expenses);

  const values = [
    formatCurrency(total),
    topCategory
      ? `${topCategory[0]} · ${formatCurrency(topCategory[1])}`
      : "—",
    formatCurrency(avgDaily),
  ];

  return (
    <section className="grid gap-4 md:grid-cols-3">
      {cards.map((card, index) => (
        <article
          key={card.label}
          className="rounded-3xl bg-white/80 p-5 shadow-sm ring-1 ring-slate-100 backdrop-blur-sm"
        >
          <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
            {card.label}
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{values[index]}</p>
        </article>
      ))}
    </section>
  );
};

