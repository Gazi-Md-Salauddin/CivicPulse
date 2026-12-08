
"use client";

import { Dropdown, Label } from "@heroui/react";
import { ChevronDown } from "lucide-react";

export type CategoryFilter =
  | "all"
  | "road_damage"
  | "streetlight"
  | "drainage"
  | "footpath"
  | "waste_management"
  | "public_infrastructure";

interface CategoryDropdownProps {
  value: CategoryFilter;
  onChange: (category: CategoryFilter) => void;
}

const categories: { label: string; value: CategoryFilter }[] = [
  { label: "All categories", value: "all" },
  { label: "Road Damage", value: "road_damage" },
  { label: "Streetlight", value: "streetlight" },
  { label: "Drainage", value: "drainage" },
  { label: "Footpath", value: "footpath" },
  { label: "Waste Management", value: "waste_management" },
  { label: "Public Infrastructure", value: "public_infrastructure" },
];

export default function CategoryDropdown({
  value,
  onChange,
}: CategoryDropdownProps) {
  const selectedCategory = categories.find(
    (category) => category.value === value
  );

  return (
    <Dropdown>
      <Dropdown.Trigger
        className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-left text-sm text-gray-700 outline-none hover:border-[#0F766E] focus-visible:ring-2 focus-visible:ring-teal-100"
        aria-label="Filter by category"
      >
        <span>{selectedCategory?.label || "All categories"}</span>
        <ChevronDown size={16} className="text-gray-400" />
      </Dropdown.Trigger>

      <Dropdown.Popover>
        <Dropdown.Menu aria-label="Filter by category">
          {categories.map((category) => (
            <Dropdown.Item
              key={category.value}
              id={category.value}
              textValue={category.label}
              onClick={() => onChange(category.value)}
            >
              <Label>{category.label}</Label>
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
