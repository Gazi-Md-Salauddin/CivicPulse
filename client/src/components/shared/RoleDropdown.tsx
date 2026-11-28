"use client";

import { Dropdown, Label } from "@heroui/react";
import { ChevronDown } from "lucide-react";

export type RoleFilter =
    | "All"
    | "Admin"
    | "Department Manager"
    | "Maintenance Staff"
    | "Citizen";

interface RoleDropdownProps {
    value: RoleFilter;
    onChange: (role: RoleFilter) => void;
}

const selectedRoles: RoleFilter[] = [
    "All",
    "Admin",
    "Department Manager",
    "Maintenance Staff",
    "Citizen",
];

export default function RoleDropdown({
    value,
    onChange,
}: RoleDropdownProps) {
    return (
        <Dropdown>
            <Dropdown.Trigger
                className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-left text-sm text-gray-700 outline-none hover:border-[#0F766E] focus-visible:ring-2 focus-visible:ring-teal-100"
                aria-label="Filter users by role"
            >
                <span>{value === "All" ? "All Roles" : value}</span>
                <ChevronDown size={16} className="text-gray-400" />
            </Dropdown.Trigger>
            <Dropdown.Popover>
                <Dropdown.Menu aria-label="Filter users by role">
                    {selectedRoles.map((role) => (
                        <Dropdown.Item
                            key={role}
                            id={role}
                            textValue={role === "All" ? "All Roles" : role}
                            onClick={() => onChange(role)}
                        >
                            <Label>{role === "All" ? "All Roles" : role}</Label>
                        </Dropdown.Item>
                    ))}
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown>
    );
}
