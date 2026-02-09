"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@nextui-org/react";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: "📊" },
  { label: "Expenses", href: "/expenses", icon: "💰" },
  { label: "Categories", href: "/categories", icon: "🏷️" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 p-4 flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">💸 ExpenseTracker</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your finances</p>
      </div>

      <nav className="flex flex-col gap-2 flex-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <Button
                fullWidth
                variant={isActive ? "flat" : "light"}
                color={isActive ? "primary" : "default"}
                className={`justify-start text-left h-12 ${
                  isActive ? "font-semibold" : ""
                }`}
                startContent={<span className="text-lg">{item.icon}</span>}
              >
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-400 text-center">
          Expense Tracker v1.0
        </p>
      </div>
    </aside>
  );
}
