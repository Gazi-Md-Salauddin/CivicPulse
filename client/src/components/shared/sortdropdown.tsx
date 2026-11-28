"use client";

import { Dropdown, Label } from "@heroui/react";
import { ChevronDown } from "lucide-react";

export type Sort =
    | "Latest"
    | "Oldest"

interface SortProps {
    value: Sort;
    onChange: (category: Sort) => void;
}

const sorts: Sort[] = [
    "Latest",
    "Oldest",
];

export default function SortDropdown({
    value,
    onChange,
}: SortProps) {
    return (
        <Dropdown>
            <Dropdown.Trigger
                className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-left text-sm text-gray-700 outline-none hover:border-[#0F766E] focus-visible:ring-2 focus-visible:ring-teal-100"
                aria-label="Filter by priority"
            >
                <span>{value === "Latest" ? "Latest" : value}</span>
                <ChevronDown size={16} className="text-gray-400" />
            </Dropdown.Trigger>
            <Dropdown.Popover>
                <Dropdown.Menu aria-label="Filter by sort">
                    {sorts.map((sort) => (
                        <Dropdown.Item
                            key={sort}
                            id={sort}
                            textValue={sort === "Latest" ? "Latest" : sort}
                            onClick={() => onChange(sort)}
                        >
                            <Label>{sort === "Latest" ? "Latest" : sort}</Label>
                        </Dropdown.Item>
                    ))}
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown>
    );
}
