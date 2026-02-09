"use client";

import { useState, useMemo } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Chip,
  Tooltip,
  Pagination,
} from "@nextui-org/react";
import type { Expense, Category, SortField, SortDirection } from "@/types/expense";

interface ExpenseTableProps {
  expenses: Expense[];
  categories: Category[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

const ROWS_PER_PAGE = 10;

export default function ExpenseTable({
  expenses,
  categories,
  onEdit,
  onDelete,
}: ExpenseTableProps) {
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [page, setPage] = useState(1);

  const sortedExpenses = useMemo(() => {
    return [...expenses].sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case "date":
          comparison = a.date.localeCompare(b.date);
          break;
        case "amount":
          comparison = a.amount - b.amount;
          break;
        case "category":
          comparison = a.category.localeCompare(b.category);
          break;
        case "description":
          comparison = a.description.localeCompare(b.description);
          break;
      }
      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [expenses, sortField, sortDirection]);

  const totalPages = Math.ceil(sortedExpenses.length / ROWS_PER_PAGE);
  const paginatedExpenses = sortedExpenses.slice(
    (page - 1) * ROWS_PER_PAGE,
    page * ROWS_PER_PAGE
  );

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const getCategoryColor = (categoryName: string) => {
    const cat = categories.find((c) => c.name === categoryName);
    return cat?.color || "#889096";
  };

  const getCategoryIcon = (categoryName: string) => {
    const cat = categories.find((c) => c.name === categoryName);
    return cat?.icon || "📦";
  };

  const getSortIndicator = (field: SortField) => {
    if (sortField !== field) return "";
    return sortDirection === "asc" ? " ↑" : " ↓";
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-4xl mb-4">📭</p>
        <p className="text-lg">No expenses found</p>
        <p className="text-sm mt-1">Add your first expense to get started!</p>
      </div>
    );
  }

  return (
    <div>
      <Table
        aria-label="Expenses table"
        isStriped
        bottomContent={
          totalPages > 1 ? (
            <div className="flex w-full justify-center">
              <Pagination
                isCompact
                showControls
                showShadow
                color="primary"
                page={page}
                total={totalPages}
                onChange={setPage}
              />
            </div>
          ) : null
        }
      >
        <TableHeader>
          <TableColumn>
            <button
              className="font-semibold text-left"
              onClick={() => handleSort("date")}
            >
              Date{getSortIndicator("date")}
            </button>
          </TableColumn>
          <TableColumn>
            <button
              className="font-semibold text-left"
              onClick={() => handleSort("description")}
            >
              Description{getSortIndicator("description")}
            </button>
          </TableColumn>
          <TableColumn>
            <button
              className="font-semibold text-left"
              onClick={() => handleSort("category")}
            >
              Category{getSortIndicator("category")}
            </button>
          </TableColumn>
          <TableColumn>
            <button
              className="font-semibold text-right w-full"
              onClick={() => handleSort("amount")}
            >
              Amount{getSortIndicator("amount")}
            </button>
          </TableColumn>
          <TableColumn>
            <span className="font-semibold">Actions</span>
          </TableColumn>
        </TableHeader>
        <TableBody>
          {paginatedExpenses.map((expense) => (
            <TableRow key={expense.id}>
              <TableCell>
                <span className="text-sm text-gray-600">
                  {new Date(expense.date + "T00:00:00").toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </TableCell>
              <TableCell>
                <div>
                  <p className="font-medium">{expense.description}</p>
                  {expense.notes && (
                    <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[200px]">
                      {expense.notes}
                    </p>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <Chip
                  size="sm"
                  variant="flat"
                  style={{
                    backgroundColor: getCategoryColor(expense.category) + "20",
                    color: getCategoryColor(expense.category),
                  }}
                >
                  {getCategoryIcon(expense.category)} {expense.category}
                </Chip>
              </TableCell>
              <TableCell>
                <span className="font-semibold text-right block">
                  {formatCurrency(expense.amount)}
                </span>
              </TableCell>
              <TableCell>
                <div className="flex gap-1">
                  <Tooltip content="Edit">
                    <Button
                      isIconOnly
                      size="sm"
                      variant="light"
                      onPress={() => onEdit(expense)}
                    >
                      ✏️
                    </Button>
                  </Tooltip>
                  <Tooltip content="Delete" color="danger">
                    <Button
                      isIconOnly
                      size="sm"
                      variant="light"
                      color="danger"
                      onPress={() => onDelete(expense.id)}
                    >
                      🗑️
                    </Button>
                  </Tooltip>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
