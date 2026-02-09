"use client";

import Sidebar from "@/components/Sidebar";
import StatsCards from "@/components/StatsCards";
import DashboardCharts from "@/components/DashboardCharts";
import { useExpenseStore } from "@/store/useExpenseStore";
import { Card, CardBody } from "@nextui-org/react";

export default function DashboardPage() {
  const {
    expenses,
    categories,
    isLoaded,
    getTotalExpenses,
    getThisMonthTotal,
    getThisWeekTotal,
    getMonthlyTotals,
    getCategoryTotals,
  } = useExpenseStore();

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-400">Loading...</p>
          </div>
        </main>
      </div>
    );
  }

  const recentExpenses = [...expenses]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  const getCategoryIcon = (categoryName: string) => {
    const cat = categories.find((c) => c.name === categoryName);
    return cat?.icon || "📦";
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">
              Overview of your spending
            </p>
          </div>

          <div className="mb-6">
            <StatsCards
              totalExpenses={getTotalExpenses()}
              thisMonthTotal={getThisMonthTotal()}
              thisWeekTotal={getThisWeekTotal()}
              expenseCount={expenses.length}
            />
          </div>

          <div className="mb-6">
            <DashboardCharts
              monthlyTotals={getMonthlyTotals()}
              categoryTotals={getCategoryTotals()}
            />
          </div>

          {/* Recent Expenses */}
          <Card className="border border-gray-200" shadow="none">
            <CardBody className="p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Expenses</h3>
              {recentExpenses.length === 0 ? (
                <p className="text-gray-400 text-center py-4">
                  No expenses yet
                </p>
              ) : (
                <div className="space-y-3">
                  {recentExpenses.map((expense) => (
                    <div
                      key={expense.id}
                      className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">
                          {getCategoryIcon(expense.category)}
                        </span>
                        <div>
                          <p className="font-medium text-sm">
                            {expense.description}
                          </p>
                          <p className="text-xs text-gray-400">
                            {expense.category} &middot;{" "}
                            {new Date(
                              expense.date + "T00:00:00"
                            ).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                      <span className="font-semibold text-sm">
                        {formatCurrency(expense.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </main>
    </div>
  );
}
