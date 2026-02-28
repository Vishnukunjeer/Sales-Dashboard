// MOLECULE: ChartTypeSelector
"use client";

import { BarChart2, LineChart, PieChart } from "lucide-react";
import Button from "@/components/atoms/Button";
import type { ChartType } from "@/types/sales";

interface ChartTypeSelectorProps {
    value: ChartType;
    onChange: (type: ChartType) => void;
}

const options: { type: ChartType; label: string; icon: React.ReactNode }[] = [
    { type: "bar", label: "Bar", icon: <BarChart2 size={15} /> },
    { type: "line", label: "Line", icon: <LineChart size={15} /> },
    { type: "pie", label: "Pie", icon: <PieChart size={15} /> },
];

export default function ChartTypeSelector({
    value,
    onChange,
}: ChartTypeSelectorProps) {
    return (
        <div className="flex items-center gap-1 rounded-lg bg-gray-900 p-1 border border-gray-700">
            {options.map((opt) => (
                <Button
                    key={opt.type}
                    variant={value === opt.type ? "active" : "ghost"}
                    size="sm"
                    onClick={() => onChange(opt.type)}
                    className="gap-1.5"
                >
                    {opt.icon}
                    {opt.label}
                </Button>
            ))}
        </div>
    );
}
