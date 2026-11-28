"use client";

import { Dropdown, Label } from "@heroui/react";
import { ChevronDown } from "lucide-react";

export type departmentFilter =
    | "All"
    | "Active"
    | "Inactive";

interface DepartmentProps {
    value: departmentFilter;
    onChange: (role: departmentFilter) => void;
}

const departmentFilter: departmentFilter[] = [
    "All",
    "Active",
    "Inactive"
];

export default function DepartmentDropdown({
    value,
    onChange,
}: DepartmentProps) {
    return (
        <Dropdown>
            <Dropdown.Trigger
                className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-left text-sm text-gray-700 outline-none hover:border-[#0F766E] focus-visible:ring-2 focus-visible:ring-teal-100"
                aria-label="Filter department by status"
            >
                <span>{value === "All" ? "All Department" : value}</span>
                <ChevronDown size={16} className="text-gray-400" />
            </Dropdown.Trigger>
            <Dropdown.Popover>
                <Dropdown.Menu aria-label="Filter department by status">
                    {departmentFilter.map((department) => (
                        <Dropdown.Item
                            key={department}
                            id={department}
                            textValue={department === "All" ? "All Department" : department}
                            onClick={() => onChange(department)}
                        >
                            <Label>{department === "All" ? "All Department" : department}</Label>
                        </Dropdown.Item>
                    ))}
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown>
    );
}
