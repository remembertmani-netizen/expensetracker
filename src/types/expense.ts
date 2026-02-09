export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string; // ISO date string
  notes?: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export type SortField = "date" | "amount" | "category" | "description";
export type SortDirection = "asc" | "desc";

export interface ExpenseFilter {
  search: string;
  category: string;
  dateFrom: string;
  dateTo: string;
}

export interface MonthlyTotal {
  month: string;
  total: number;
}

export interface CategoryTotal {
  category: string;
  total: number;
  color: string;
}
