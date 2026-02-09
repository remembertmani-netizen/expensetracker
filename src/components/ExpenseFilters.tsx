"use client";

import { Input, Select, SelectItem, Button } from "@nextui-org/react";
import type { Category, ExpenseFilter } from "@/types/expense";

interface ExpenseFiltersProps {
  filter: ExpenseFilter;
  onFilterChange: (filter: ExpenseFilter) => void;
  categories: Category[];
}

export default function ExpenseFilters({
  filter,
  onFilterChange,
  categories,
}: ExpenseFiltersProps) {
  const handleClear = () => {
    onFilterChange({
      search: "",
      category: "",
      dateFrom: "",
      dateTo: "",
    });
  };

  const hasActiveFilters =
    filter.search || filter.category || filter.dateFrom || filter.dateTo;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex flex-wrap gap-3 items-end">
        <div className="flex-1 min-w-[200px]">
          <Input
            label="Search"
            placeholder="Search expenses..."
            size="sm"
            value={filter.search}
            onValueChange={(value) =>
              onFilterChange({ ...filter, search: value })
            }
            isClearable
            onClear={() => onFilterChange({ ...filter, search: "" })}
          />
        </div>
        <div className="w-48">
          <Select
            label="Category"
            placeholder="All categories"
            size="sm"
            selectedKeys={filter.category ? [filter.category] : []}
            onSelectionChange={(keys) => {
              const selected = Array.from(keys)[0] as string;
              onFilterChange({ ...filter, category: selected || "" });
            }}
          >
            {categories.map((cat) => (
              <SelectItem key={cat.name} textValue={cat.name}>
                <span>
                  {cat.icon} {cat.name}
                </span>
              </SelectItem>
            ))}
          </Select>
        </div>
        <div className="w-40">
          <Input
            label="From"
            type="date"
            size="sm"
            value={filter.dateFrom}
            onValueChange={(value) =>
              onFilterChange({ ...filter, dateFrom: value })
            }
          />
        </div>
        <div className="w-40">
          <Input
            label="To"
            type="date"
            size="sm"
            value={filter.dateTo}
            onValueChange={(value) =>
              onFilterChange({ ...filter, dateTo: value })
            }
          />
        </div>
        {hasActiveFilters && (
          <Button size="sm" variant="flat" color="danger" onPress={handleClear}>
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
}
