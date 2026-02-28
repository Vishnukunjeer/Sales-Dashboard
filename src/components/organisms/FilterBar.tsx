// ORGANISM: FilterBar – Combined controls bar
"use client";

import ChartTypeSelector from "@/components/molecules/ChartTypeSelector";
import FilterInput from "@/components/molecules/FilterInput";
import YearSelector from "@/components/molecules/YearSelector";
import CategorySelector from "@/components/molecules/CategorySelector";
import Card from "@/components/atoms/Card";
import type { ChartType, YearKey, Category } from "@/types/sales";

interface FilterBarProps {
    chartType: ChartType;
    onChartTypeChange: (t: ChartType) => void;
    selectedYears: YearKey[];
    onYearsChange: (y: YearKey[]) => void;
    threshold: number;
    onThresholdChange: (v: number) => void;
    selectedCategory: Category | "All";
    onCategoryChange: (c: Category | "All") => void;
}

export default function FilterBar({
    chartType,
    onChartTypeChange,
    selectedYears,
    onYearsChange,
    threshold,
    onThresholdChange,
    selectedCategory,
    onCategoryChange,
}: FilterBarProps) {
    return (
        <Card padding="sm" className="flex flex-wrap items-end gap-4 lg:gap-6">
            <ChartTypeSelector value={chartType} onChange={onChartTypeChange} />
            <div className="h-8 w-px bg-gray-700 hidden lg:block" />
            <YearSelector selected={selectedYears} onChange={onYearsChange} />
            <div className="h-8 w-px bg-gray-700 hidden lg:block" />
            <CategorySelector selected={selectedCategory} onChange={onCategoryChange} />
            <div className="h-8 w-px bg-gray-700 hidden lg:block" />
            <FilterInput value={threshold} onChange={onThresholdChange} />
        </Card>
    );
}
