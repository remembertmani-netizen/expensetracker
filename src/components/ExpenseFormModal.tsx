"use client";

import { useState, useEffect } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Select,
  SelectItem,
  Textarea,
} from "@nextui-org/react";
import type { Expense, Category } from "@/types/expense";

interface ExpenseFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (expense: Omit<Expense, "id" | "createdAt">) => void;
  categories: Category[];
  expense?: Expense | null;
}

export default function ExpenseFormModal({
  isOpen,
  onClose,
  onSave,
  categories,
  expense,
}: ExpenseFormModalProps) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (expense) {
      setDescription(expense.description);
      setAmount(String(expense.amount));
      setCategory(expense.category);
      setDate(expense.date);
      setNotes(expense.notes || "");
    } else {
      setDescription("");
      setAmount("");
      setCategory("");
      setDate(new Date().toISOString().split("T")[0]);
      setNotes("");
    }
    setErrors({});
  }, [expense, isOpen]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!description.trim()) newErrors.description = "Description is required";
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0)
      newErrors.amount = "Valid amount is required";
    if (!category) newErrors.category = "Category is required";
    if (!date) newErrors.date = "Date is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({
      description: description.trim(),
      amount: parseFloat(Number(amount).toFixed(2)),
      category,
      date,
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">
          {expense ? "Edit Expense" : "Add New Expense"}
        </ModalHeader>
        <ModalBody>
          <div className="flex flex-col gap-4">
            <Input
              label="Description"
              placeholder="What did you spend on?"
              value={description}
              onValueChange={setDescription}
              isInvalid={!!errors.description}
              errorMessage={errors.description}
              isRequired
            />
            <Input
              label="Amount"
              placeholder="0.00"
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onValueChange={setAmount}
              isInvalid={!!errors.amount}
              errorMessage={errors.amount}
              startContent={
                <span className="text-gray-400 text-sm">$</span>
              }
              isRequired
            />
            <Select
              label="Category"
              placeholder="Select a category"
              selectedKeys={category ? [category] : []}
              onSelectionChange={(keys) => {
                const selected = Array.from(keys)[0] as string;
                setCategory(selected || "");
              }}
              isInvalid={!!errors.category}
              errorMessage={errors.category}
              isRequired
            >
              {categories.map((cat) => (
                <SelectItem key={cat.name} textValue={cat.name}>
                  <span>
                    {cat.icon} {cat.name}
                  </span>
                </SelectItem>
              ))}
            </Select>
            <Input
              label="Date"
              type="date"
              value={date}
              onValueChange={setDate}
              isInvalid={!!errors.date}
              errorMessage={errors.date}
              isRequired
            />
            <Textarea
              label="Notes (optional)"
              placeholder="Add any additional notes..."
              value={notes}
              onValueChange={setNotes}
              minRows={2}
            />
          </div>
        </ModalBody>
        <ModalFooter>
          <Button variant="light" onPress={onClose}>
            Cancel
          </Button>
          <Button color="primary" onPress={handleSave}>
            {expense ? "Update" : "Add Expense"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
