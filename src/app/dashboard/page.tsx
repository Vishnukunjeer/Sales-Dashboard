// Dashboard Page – assembles all organisms inside DashboardTemplate
"use client";

import { useState } from "react";
import DashboardTemplate from "@/components/templates/DashboardTemplate";
import FilterBar from "@/components/organisms/FilterBar";
import MetricsSummary from "@/components/organisms/MetricsSummary";
import SalesChart from "@/components/organisms/SalesChart";
import SalesTable from "@/components/organisms/SalesTable";
import Card from "@/components/atoms/Card";
import { getKpiMetrics } from "@/data/salesData";
import type { ChartType, YearKey, Category } from "@/types/sales";

export default function DashboardPage() {
    const [chartType, setChartType] = useState<ChartType>("bar");
    const [selectedYears, setSelectedYears] = useState<YearKey[]>(["2022", "2023", "2024"]);
    const [threshold, setThreshold] = useState<number>(0);
    const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");

    const kpi = getKpiMetrics(selectedYears, threshold);

    return (
        <DashboardTemplate>
            {/* Page heading */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Sales Analytics
                </h1>
                <p className="mt-1 text-sm text-gray-400">
                    Superstore dataset — Furniture, Technology & Office Supplies revenue 2022–2024
                </p>
            </div>

            {/* KPI Summary Section */}
            <section aria-label="Key Performance Indicators" className="mb-6">
                <MetricsSummary
                    totalRevenue={kpi.totalRevenue}
                    totalUnits={kpi.totalUnits}
                    avgOrderValue={kpi.avgOrderValue}
                    growthRate={kpi.latestGrowth}
                />
            </section>

            {/* Filter Controls */}
            <section aria-label="Filters" className="mb-6">
                <FilterBar
                    chartType={chartType}
                    onChartTypeChange={setChartType}
                    selectedYears={selectedYears}
                    onYearsChange={setSelectedYears}
                    threshold={threshold}
                    onThresholdChange={setThreshold}
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                />
            </section>

            {/* Chart Section */}
            <section aria-label="Sales Chart" className="mb-6">
                <Card glow>
                    <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
                        <div>
                            <h2 className="text-base font-semibold text-white">
                                Monthly Revenue
                            </h2>
                            <p className="text-xs text-gray-500 mt-0.5">
                                {chartType === "pie"
                                    ? "Revenue share by category"
                                    : `Year-over-year comparison — ${selectedYears.join(", ")}`}
                            </p>
                        </div>
                        <div className="flex gap-2 flex-wrap">
                            {selectedYears.map((y) => (
                                <span key={y} className="flex items-center gap-1.5 text-xs text-gray-400">
                                    <span
                                        className="inline-block h-2.5 w-2.5 rounded-sm"
                                        style={{
                                            backgroundColor:
                                                y === "2022" ? "#6366f1" : y === "2023" ? "#14b8a6" : "#f59e0b",
                                        }}
                                    />
                                    {y}
                                </span>
                            ))}
                        </div>
                    </div>
                    <SalesChart
                        chartType={chartType}
                        selectedYears={selectedYears}
                        threshold={threshold}
                        category={selectedCategory}
                    />
                </Card>
            </section>

            {/* Table Section */}
            <section aria-label="Monthly Breakdown Table">
                <SalesTable
                    selectedYears={selectedYears}
                    threshold={threshold}
                    category={selectedCategory}
                />
            </section>
        </DashboardTemplate>
    );
}
