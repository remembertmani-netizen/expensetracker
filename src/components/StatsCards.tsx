"use client";

import { Card, CardBody } from "@nextui-org/react";

interface StatsCardsProps {
  totalExpenses: number;
  thisMonthTotal: number;
  thisWeekTotal: number;
  expenseCount: number;
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);

export default function StatsCards({
  totalExpenses,
  thisMonthTotal,
  thisWeekTotal,
  expenseCount,
}: StatsCardsProps) {
  const stats = [
    {
      label: "Total Expenses",
      value: formatCurrency(totalExpenses),
      icon: "💰",
      color: "bg-blue-50 border-blue-200",
      textColor: "text-blue-700",
    },
    {
      label: "This Month",
      value: formatCurrency(thisMonthTotal),
      icon: "📅",
      color: "bg-green-50 border-green-200",
      textColor: "text-green-700",
    },
    {
      label: "This Week",
      value: formatCurrency(thisWeekTotal),
      icon: "📆",
      color: "bg-purple-50 border-purple-200",
      textColor: "text-purple-700",
    },
    {
      label: "Total Transactions",
      value: String(expenseCount),
      icon: "📝",
      color: "bg-orange-50 border-orange-200",
      textColor: "text-orange-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className={`border ${stat.color}`} shadow="none">
          <CardBody className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className={`text-2xl font-bold mt-1 ${stat.textColor}`}>
                  {stat.value}
                </p>
              </div>
              <span className="text-3xl">{stat.icon}</span>
            </div>
          </CardBody>
        </Card>
      ))}
    </div>
  );
}
