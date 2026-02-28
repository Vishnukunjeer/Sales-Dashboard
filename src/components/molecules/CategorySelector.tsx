// MOLECULE: CategorySelector
"use client";

import clsx from "clsx";
import type { Category } from "@/types/sales";

const CATEGORIES: (Category | "All")[] = [
    "All", "Furniture", "Technology", "Office Supplies",
];

const COLORS: Record<string, string> = {
    All: "bg-indigo-600 text-white shadow-indigo-500/30",
    Furniture: "bg-amber-500 text-white shadow-amber-500/30",
    Technology: "bg-teal-500 text-white shadow-teal-500/30",
    "Office Supplies": "bg-purple-500 text-white shadow-purple-500/30",
};

interface CategorySelectorProps {
    selected: Category | "All";
    onChange: (cat: Category | "All") => void;
}

export default function CategorySelector({
    selected,
    onChange,
}: CategorySelectorProps) {
    return (
        <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-widest text-gray-500 mr-1">
                Category
            </span>
            {CATEGORIES.map((cat) => (
                <button
                    key={cat}
                    onClick={() => onChange(cat)}
                    className={clsx(
                        "rounded-md px-3 py-1.5 text-sm font-medium transition-all duration-200",
                        selected === cat
                            ? `shadow-lg ${COLORS[cat]}`
                            : "border border-gray-600 text-gray-400 hover:border-gray-500 hover:text-gray-200"
                    )}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
}
