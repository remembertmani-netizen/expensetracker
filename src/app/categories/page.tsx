"use client";

import { useState } from "react";
import {
  Button,
  Card,
  CardBody,
  Input,
  useDisclosure,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Chip,
} from "@nextui-org/react";
import Sidebar from "@/components/Sidebar";
import DeleteConfirmModal from "@/components/DeleteConfirmModal";
import { useExpenseStore } from "@/store/useExpenseStore";
import type { Category } from "@/types/expense";

const EMOJI_OPTIONS = [
  "🍔", "🚗", "🛍️", "🎬", "💡", "🏥", "📚", "📦",
  "✈️", "🏠", "💪", "🎮", "🎵", "👔", "💻", "🐾",
  "🎁", "☕", "🏦", "📱",
];

const COLOR_OPTIONS = [
  "#F5A524", "#0072F5", "#7828C8", "#F31260", "#17C964",
  "#06B7DB", "#FF6B6B", "#889096", "#E91E8C", "#FF8C00",
];

export default function CategoriesPage() {
  const {
    categories,
    expenses,
    isLoaded,
    addCategory,
    updateCategory,
    deleteCategory,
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

  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("📦");
  const [color, setColor] = useState("#0072F5");
  const [error, setError] = useState("");

  const handleAdd = () => {
    setEditingCategory(null);
    setName("");
    setIcon("📦");
    setColor("#0072F5");
    setError("");
    onFormOpen();
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setName(category.name);
    setIcon(category.icon);
    setColor(category.color);
    setError("");
    onFormOpen();
  };

  const handleSave = () => {
    if (!name.trim()) {
      setError("Category name is required");
      return;
    }

    const duplicate = categories.find(
      (c) =>
        c.name.toLowerCase() === name.trim().toLowerCase() &&
        c.id !== editingCategory?.id
    );
    if (duplicate) {
      setError("Category name already exists");
      return;
    }

    if (editingCategory) {
      updateCategory(editingCategory.id, {
        name: name.trim(),
        icon,
        color,
      });
    } else {
      addCategory({ name: name.trim(), icon, color });
    }
    onFormClose();
  };

  const handleDeleteClick = (id: string) => {
    setDeletingId(id);
    onDeleteOpen();
  };

  const handleDeleteConfirm = () => {
    if (deletingId) {
      deleteCategory(deletingId);
      setDeletingId(null);
    }
    onDeleteClose();
  };

  const getExpenseCount = (categoryName: string) => {
    return expenses.filter((e) => e.category === categoryName).length;
  };

  const getCategoryTotal = (categoryName: string) => {
    return expenses
      .filter((e) => e.category === categoryName)
      .reduce((sum, e) => sum + e.amount, 0);
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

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
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Categories</h1>
              <p className="text-sm text-gray-500 mt-1">
                Manage your expense categories
              </p>
            </div>
            <Button color="primary" onPress={handleAdd} size="lg">
              + Add Category
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map((category) => (
              <Card
                key={category.id}
                className="border border-gray-200"
                shadow="none"
              >
                <CardBody className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                        style={{ backgroundColor: category.color + "20" }}
                      >
                        {category.icon}
                      </div>
                      <div>
                        <p className="font-semibold">{category.name}</p>
                        <div className="flex gap-2 mt-1">
                          <Chip size="sm" variant="flat">
                            {getExpenseCount(category.name)} expenses
                          </Chip>
                          <Chip size="sm" variant="flat" color="success">
                            {formatCurrency(getCategoryTotal(category.name))}
                          </Chip>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        isIconOnly
                        size="sm"
                        variant="light"
                        onPress={() => handleEdit(category)}
                      >
                        ✏️
                      </Button>
                      <Button
                        isIconOnly
                        size="sm"
                        variant="light"
                        color="danger"
                        onPress={() => handleDeleteClick(category.id)}
                      >
                        🗑️
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>

        {/* Category Form Modal */}
        <Modal isOpen={isFormOpen} onClose={onFormClose} size="lg">
          <ModalContent>
            <ModalHeader>
              {editingCategory ? "Edit Category" : "Add New Category"}
            </ModalHeader>
            <ModalBody>
              <div className="flex flex-col gap-4">
                <Input
                  label="Category Name"
                  placeholder="Enter category name"
                  value={name}
                  onValueChange={(v) => {
                    setName(v);
                    setError("");
                  }}
                  isInvalid={!!error}
                  errorMessage={error}
                  isRequired
                />

                <div>
                  <p className="text-sm font-medium mb-2">Icon</p>
                  <div className="flex flex-wrap gap-2">
                    {EMOJI_OPTIONS.map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => setIcon(emoji)}
                        className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl border-2 transition-colors ${
                          icon === emoji
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Color</p>
                  <div className="flex flex-wrap gap-2">
                    {COLOR_OPTIONS.map((c) => (
                      <button
                        key={c}
                        onClick={() => setColor(c)}
                        className={`w-10 h-10 rounded-lg border-2 transition-transform ${
                          color === c
                            ? "border-gray-800 scale-110"
                            : "border-transparent"
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>

                {/* Preview */}
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-2">Preview</p>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-md flex items-center justify-center"
                      style={{ backgroundColor: color + "20" }}
                    >
                      {icon}
                    </div>
                    <span className="font-medium">
                      {name || "Category Name"}
                    </span>
                  </div>
                </div>
              </div>
            </ModalBody>
            <ModalFooter>
              <Button variant="light" onPress={onFormClose}>
                Cancel
              </Button>
              <Button color="primary" onPress={handleSave}>
                {editingCategory ? "Update" : "Add Category"}
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        <DeleteConfirmModal
          isOpen={isDeleteOpen}
          onClose={onDeleteClose}
          onConfirm={handleDeleteConfirm}
          title="Delete Category"
          message="Are you sure you want to delete this category? Expenses in this category will not be deleted."
        />
      </main>
    </div>
  );
}
