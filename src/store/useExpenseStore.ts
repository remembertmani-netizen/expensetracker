"use client";

import { useState, useCallback, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import type { Expense, Category, ExpenseFilter } from "@/types/expense";

const EXPENSES_KEY = "expense-tracker-expenses";
const CATEGORIES_KEY = "expense-tracker-categories";

const DEFAULT_CATEGORIES: Category[] = [
  { id: "1", name: "Food & Dining", color: "#F5A524", icon: "🍔" },
  { id: "2", name: "Transportation", color: "#0072F5", icon: "🚗" },
  { id: "3", name: "Shopping", color: "#7828C8", icon: "🛍️" },
  { id: "4", name: "Entertainment", color: "#F31260", icon: "🎬" },
  { id: "5", name: "Bills & Utilities", color: "#17C964", icon: "💡" },
  { id: "6", name: "Healthcare", color: "#06B7DB", icon: "🏥" },
  { id: "7", name: "Education", color: "#F5A524", icon: "📚" },
  { id: "8", name: "Other", color: "#889096", icon: "📦" },
];

const SAMPLE_EXPENSES: Expense[] = [
  {
    id: uuidv4(),
    description: "Grocery shopping",
    amount: 85.5,
    category: "Food & Dining",
    date: "2026-02-08",
    notes: "Weekly groceries from supermarket",
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    description: "Electric bill",
    amount: 120.0,
    category: "Bills & Utilities",
    date: "2026-02-05",
    notes: "Monthly electricity",
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    description: "Gas station",
    amount: 45.0,
    category: "Transportation",
    date: "2026-02-07",
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    description: "Movie tickets",
    amount: 32.0,
    category: "Entertainment",
    date: "2026-02-03",
    notes: "Two tickets for weekend movie",
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    description: "New headphones",
    amount: 199.99,
    category: "Shopping",
    date: "2026-02-01",
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    description: "Lunch with colleagues",
    amount: 28.5,
    category: "Food & Dining",
    date: "2026-02-06",
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    description: "Online course",
    amount: 49.99,
    category: "Education",
    date: "2026-01-28",
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    description: "Doctor visit",
    amount: 75.0,
    category: "Healthcare",
    date: "2026-01-25",
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    description: "Internet bill",
    amount: 59.99,
    category: "Bills & Utilities",
    date: "2026-01-30",
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    description: "Coffee shop",
    amount: 12.5,
    category: "Food & Dining",
    date: "2026-02-09",
    createdAt: new Date().toISOString(),
  },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, data: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // silently fail
  }
}

export function useExpenseStore() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const storedExpenses = loadFromStorage<Expense[]>(EXPENSES_KEY, SAMPLE_EXPENSES);
    const storedCategories = loadFromStorage<Category[]>(CATEGORIES_KEY, DEFAULT_CATEGORIES);
    setExpenses(storedExpenses);
    setCategories(storedCategories);
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveToStorage(EXPENSES_KEY, expenses);
    }
  }, [expenses, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      saveToStorage(CATEGORIES_KEY, categories);
    }
  }, [categories, isLoaded]);

  const addExpense = useCallback((expense: Omit<Expense, "id" | "createdAt">) => {
    const newExpense: Expense = {
      ...expense,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
    return newExpense;
  }, []);

  const updateExpense = useCallback((id: string, updates: Partial<Omit<Expense, "id" | "createdAt">>) => {
    setExpenses((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updates } : e))
    );
  }, []);

  const deleteExpense = useCallback((id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const addCategory = useCallback((category: Omit<Category, "id">) => {
    const newCategory: Category = { ...category, id: uuidv4() };
    setCategories((prev) => [...prev, newCategory]);
    return newCategory;
  }, []);

  const updateCategory = useCallback((id: string, updates: Partial<Omit<Category, "id">>) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  }, []);

  const deleteCategory = useCallback((id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const getFilteredExpenses = useCallback(
    (filter: ExpenseFilter) => {
      return expenses.filter((expense) => {
        if (filter.search) {
          const search = filter.search.toLowerCase();
          const matchesDescription = expense.description.toLowerCase().includes(search);
          const matchesNotes = expense.notes?.toLowerCase().includes(search);
          if (!matchesDescription && !matchesNotes) return false;
        }
        if (filter.category && expense.category !== filter.category) return false;
        if (filter.dateFrom && expense.date < filter.dateFrom) return false;
        if (filter.dateTo && expense.date > filter.dateTo) return false;
        return true;
      });
    },
    [expenses]
  );

  const getTotalExpenses = useCallback(() => {
    return expenses.reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const getMonthlyTotals = useCallback(() => {
    const totals: Record<string, number> = {};
    expenses.forEach((e) => {
      const month = e.date.substring(0, 7); // YYYY-MM
      totals[month] = (totals[month] || 0) + e.amount;
    });
    return Object.entries(totals)
      .map(([month, total]) => ({ month, total }))
      .sort((a, b) => a.month.localeCompare(b.month));
  }, [expenses]);

  const getCategoryTotals = useCallback(() => {
    const totals: Record<string, number> = {};
    expenses.forEach((e) => {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    });
    return Object.entries(totals)
      .map(([category, total]) => {
        const cat = categories.find((c) => c.name === category);
        return { category, total, color: cat?.color || "#889096" };
      })
      .sort((a, b) => b.total - a.total);
  }, [expenses, categories]);

  const getThisMonthTotal = useCallback(() => {
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    return expenses
      .filter((e) => e.date.startsWith(currentMonth))
      .reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const getThisWeekTotal = useCallback(() => {
    const now = new Date();
    const weekAgo = new Date(now);
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekAgoStr = weekAgo.toISOString().split("T")[0];
    return expenses
      .filter((e) => e.date >= weekAgoStr)
      .reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  return {
    expenses,
    categories,
    isLoaded,
    addExpense,
    updateExpense,
    deleteExpense,
    addCategory,
    updateCategory,
    deleteCategory,
    getFilteredExpenses,
    getTotalExpenses,
    getMonthlyTotals,
    getCategoryTotals,
    getThisMonthTotal,
    getThisWeekTotal,
  };
}
