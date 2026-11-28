"use client";

import { Dropdown, Label } from "@heroui/react";
import { ChevronDown } from "lucide-react";

export type PriorityFilter =
    | "All"
    | "Low"
    | "Medium"
    | "High"
    | "Critical"

interface PriorityDropdownProps {
    value: PriorityFilter;
    onChange: (category: PriorityFilter) => void;
}

const categories: PriorityFilter[] = [
    "All",
    "Low",
    "Medium",
    "High",
    "Critical"
];

export default function PriorityDropdown({
    value,
    onChange,
}: PriorityDropdownProps) {
    return (
        <Dropdown>
            <Dropdown.Trigger
                className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-left text-sm text-gray-700 outline-none hover:border-[#0F766E] focus-visible:ring-2 focus-visible:ring-teal-100"
                aria-label="Filter by priority"
            >
                <span>{value === "All" ? "All priorities" : value}</span>
                <ChevronDown size={16} className="text-gray-400" />
            </Dropdown.Trigger>
            <Dropdown.Popover>
                <Dropdown.Menu aria-label="Filter by priority">
                    {categories.map((priority) => (
                        <Dropdown.Item
                            key={priority}
                            id={priority}
                            textValue={priority === "All" ? "All priorities" : priority}
                            onClick={() => onChange(priority)}
                        >
                            <Label>{priority === "All" ? "All priorities" : priority}</Label>
                        </Dropdown.Item>
                    ))}
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown>
    );
}
