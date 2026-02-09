"use client";

import { useState, useMemo } from "react";
import { Button, useDisclosure } from "@nextui-org/react";
import Sidebar from "@/components/Sidebar";
import ExpenseTable from "@/components/ExpenseTable";
import ExpenseFormModal from "@/components/ExpenseFormModal";
import ExpenseFilters from "@/components/ExpenseFilters";
import DeleteConfirmModal from "@/components/DeleteConfirmModal";
import { useExpenseStore } from "@/store/useExpenseStore";
import type { Expense, ExpenseFilter } from "@/types/expense";

export default function ExpensesPage() {
  const {
    categories,
    isLoaded,
    addExpense,
    updateExpense,
    deleteExpense,
    getFilteredExpenses,
  } = useExpenseStore();

  const {
    isOpen: isFormOpen,
    onOpen: onFormOpen,
    onClose: onFormClose,
  } = useDisclosure();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<ExpenseFilter>({
    search: "",
    category: "",
    dateFrom: "",
    dateTo: "",
  });

  const filteredExpenses = useMemo(
    () => getFilteredExpenses(filter),
    [getFilteredExpenses, filter]
  );

  const handleAdd = () => {
    setEditingExpense(null);
    onFormOpen();
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    onFormOpen();
  };

  const handleSave = (data: Omit<Expense, "id" | "createdAt">) => {
    if (editingExpense) {
      updateExpense(editingExpense.id, data);
    } else {
      addExpense(data);
    }
  };

  const handleDeleteClick = (id: string) => {
    setDeletingId(id);
    onDeleteOpen();
  };

  const handleDeleteConfirm = () => {
    if (deletingId) {
      deleteExpense(deletingId);
      setDeletingId(null);
    }
    onDeleteClose();
  };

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

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Expenses</h1>
              <p className="text-sm text-gray-500 mt-1">
                {filteredExpenses.length} expense
                {filteredExpenses.length !== 1 ? "s" : ""} found
              </p>
            </div>
            <Button color="primary" onPress={handleAdd} size="lg">
              + Add Expense
            </Button>
          </div>

          <div className="mb-4">
            <ExpenseFilters
              filter={filter}
              onFilterChange={setFilter}
              categories={categories}
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-200">
            <ExpenseTable
              expenses={filteredExpenses}
              categories={categories}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
            />
          </div>
        </div>

        <ExpenseFormModal
          isOpen={isFormOpen}
          onClose={onFormClose}
          onSave={handleSave}
          categories={categories}
          expense={editingExpense}
        />

        <DeleteConfirmModal
          isOpen={isDeleteOpen}
          onClose={onDeleteClose}
          onConfirm={handleDeleteConfirm}
          title="Delete Expense"
          message="Are you sure you want to delete this expense? This action cannot be undone."
        />
      </main>
    </div>
  );
}
