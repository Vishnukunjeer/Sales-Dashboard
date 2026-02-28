// MOLECULE: YearSelector
"use client";

import clsx from "clsx";
import type { YearKey } from "@/types/sales";

const YEARS: YearKey[] = ["2022", "2023", "2024"];

interface YearSelectorProps {
    selected: YearKey[];
    onChange: (years: YearKey[]) => void;
}

export default function YearSelector({ selected, onChange }: YearSelectorProps) {
    const toggle = (year: YearKey) => {
        if (selected.includes(year)) {
            if (selected.length === 1) return; // keep at least one
            onChange(selected.filter((y) => y !== year));
        } else {
            onChange([...selected, year].sort());
        }
    };

    return (
        <div className="flex items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-widest text-gray-500 mr-1">
                Year
            </span>
            {YEARS.map((year) => {
                const active = selected.includes(year);
                return (
                    <button
                        key={year}
                        onClick={() => toggle(year)}
                        className={clsx(
                            "rounded-md px-3 py-1.5 text-sm font-semibold transition-all duration-200",
                            active
                                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                                : "border border-gray-600 text-gray-400 hover:border-gray-500 hover:text-gray-200"
                        )}
                    >
                        {year}
                    </button>
                );
            })}
        </div>
    );
}
