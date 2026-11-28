"use client";

import { Dropdown, Label } from "@heroui/react";
import { ChevronDown } from "lucide-react";

export type CategoryFilter =
    | "All"
    | "Road Damage"
    | "Streetlight"
    | "Drainage"
    | "Footpath"
    | "Waste Management"
    | "Public Infrastructure"

interface CategoryDropdownProps {
    value: CategoryFilter;
    onChange: (category: CategoryFilter) => void;
}

const categories: CategoryFilter[] = [
    "All",
    "Road Damage",
    "Streetlight",
    "Drainage",
    "Footpath",
    "Waste Management",
    "Public Infrastructure"
];

export default function CategoryDropdown({
    value,
    onChange,
}: CategoryDropdownProps) {
    return (
        <Dropdown>
            <Dropdown.Trigger
                className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-left text-sm text-gray-700 outline-none hover:border-[#0F766E] focus-visible:ring-2 focus-visible:ring-teal-100"
                aria-label="Filter by category"
            >
                <span>{value === "All" ? "All categories" : value}</span>
                <ChevronDown size={16} className="text-gray-400" />
            </Dropdown.Trigger>
            <Dropdown.Popover>
                <Dropdown.Menu aria-label="Filter by category">
                    {categories.map((category) => (
                        <Dropdown.Item
                            key={category}
                            id={category}
                            textValue={category === "All" ? "All categories" : category}
                            onClick={() => onChange(category)}
                        >
                            <Label>{category === "All" ? "All categories" : category}</Label>
                        </Dropdown.Item>
                    ))}
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown>
    );
}
