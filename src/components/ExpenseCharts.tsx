"use client";

import {
  Bar,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Line,
  ComposedChart,
  CartesianGrid,
  Cell,
} from "recharts";
import { Expense } from "@/types/expense";
import { CATEGORY_COLORS } from "@/lib/constants";
import { getCategoryBreakdown, getMonthlyTrend } from "@/lib/stats";
import { formatCurrency } from "@/lib/formatters";

type Props = {
  expenses: Expense[];
};

const CustomTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string }>;
}) => {
  if (!active || !payload?.length) return null;
  const data = payload[0];
  return (
    <div className="rounded-lg bg-white px-3 py-2 text-xs text-slate-600 shadow-lg ring-1 ring-slate-100">
      <p className="font-semibold text-slate-900">{data.name}</p>
      <p>{formatCurrency(Number(data.value))}</p>
    </div>
  );
};

export const ExpenseCharts = ({ expenses }: Props) => {
  const categoryData = Object.entries(getCategoryBreakdown(expenses)).map(
    ([category, total]) => ({
      name: category,
      value: total,
      color: CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS],
    }),
  );

  const monthlyTrend = getMonthlyTrend(expenses, 6).map((entry) => ({
    ...entry,
    average: entry.days ? entry.total / entry.days : 0,
  }));

  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <article className="rounded-3xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-100 backdrop-blur-sm">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Category breakdown</h3>
          <p className="text-sm text-slate-500">Current totals</p>
        </div>
        <div className="h-80">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                dataKey="value"
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={4}
              >
                {categoryData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </article>
      <article className="rounded-3xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-100 backdrop-blur-sm">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Monthly trend</h3>
          <p className="text-sm text-slate-500">Last 6 months</p>
        </div>
        <div className="h-80">
          <ResponsiveContainer>
            <ComposedChart data={monthlyTrend}>
              <CartesianGrid stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="total" barSize={32} radius={[8, 8, 0, 0]} fill="#a5b4fc" />
              <Line
                dataKey="average"
                type="monotone"
                stroke="#6366f1"
                strokeWidth={2.5}
                dot={{ strokeWidth: 2 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </article>
    </section>
  );
};

