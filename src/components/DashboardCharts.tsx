"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import type { MonthlyTotal, CategoryTotal } from "@/types/expense";

interface DashboardChartsProps {
  monthlyTotals: MonthlyTotal[];
  categoryTotals: CategoryTotal[];
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const formatMonth = (month: string) => {
  const [year, m] = month.split("-");
  const date = new Date(Number(year), Number(m) - 1);
  return date.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
};

export default function DashboardCharts({
  monthlyTotals,
  categoryTotals,
}: DashboardChartsProps) {
  const formattedMonthly = monthlyTotals.map((item) => ({
    ...item,
    label: formatMonth(item.month),
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Monthly Bar Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold mb-4">Monthly Spending</h3>
        {formattedMonthly.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            No data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={formattedMonthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="label" fontSize={12} />
              <YAxis
                fontSize={12}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip
                formatter={(value) => [formatCurrency(Number(value)), "Total"]}
                labelStyle={{ fontWeight: "bold" }}
              />
              <Bar
                dataKey="total"
                fill="#0072F5"
                radius={[4, 4, 0, 0]}
                maxBarSize={60}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Category Pie Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold mb-4">Spending by Category</h3>
        {categoryTotals.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            No data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryTotals}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="total"
                nameKey="category"
                label={({ name, percent }) =>
                  `${name} (${((percent as number) * 100).toFixed(0)}%)`
                }
                labelLine={false}
              >
                {categoryTotals.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [formatCurrency(Number(value)), "Total"]}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
