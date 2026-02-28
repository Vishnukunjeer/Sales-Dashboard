// ORGANISM: SalesChart – Recharts chart supporting Bar, Line, and Pie types
"use client";

import { useState, useEffect } from "react";
import {
    BarChart,
    Bar,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import type { ChartType, YearKey } from "@/types/sales";
import { getCombinedMonthlyData, getPieData } from "@/data/salesData";



const YEAR_COLORS: Record<YearKey, string> = {
    "2022": "#6366f1",
    "2023": "#14b8a6",
    "2024": "#f59e0b",
};

const PIE_COLORS = ["#f59e0b", "#6366f1", "#14b8a6"];

interface SalesChartProps {
    chartType: ChartType;
    selectedYears: YearKey[];
    threshold: number;
    category: string;
}

// Locale-independent INR formatter
const fmtINR = (n: number) =>
    `₹${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

const formatCurrency = (value: number) =>
    `₹${(value / 1000).toFixed(0)}K`;



const tooltipStyle = {
    backgroundColor: "#1f2937",
    border: "1px solid #374151",
    borderRadius: "8px",
    color: "#f9fafb",
};

export default function SalesChart({
    chartType,
    selectedYears,
    threshold,
    category,
}: SalesChartProps) {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const data = getCombinedMonthlyData(selectedYears, threshold, category);
    const pieData = getPieData(selectedYears, threshold, category);

    // Render a skeleton until client hydration is complete (avoids Recharts SSR mismatch)
    if (!isMounted) {
        return (
            <div className="flex h-[380px] items-center justify-center">
                <div className="h-full w-full animate-pulse rounded-lg bg-gray-700/30" />
            </div>
        );
    }

    if (chartType === "pie") {
        return (
            <ResponsiveContainer width="100%" height={380}>
                <PieChart>
                    <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={90}
                        outerRadius={150}
                        paddingAngle={4}
                        dataKey="value"
                        label={({ name, percent }: { name?: string; percent?: number }) =>
                            `${name ?? ""} ${((percent ?? 0) * 100).toFixed(1)}%`
                        }

                        labelLine={false}
                    >
                        {pieData.map((_, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={PIE_COLORS[index % PIE_COLORS.length]}
                                stroke="transparent"
                            />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value) => [fmtINR(value as number), ""]}
                        contentStyle={tooltipStyle}
                    />
                    <Legend
                        formatter={(value) => (
                            <span style={{ color: "#d1d5db", fontSize: "0.8rem" }}>{value}</span>
                        )}
                    />
                </PieChart>
            </ResponsiveContainer>
        );
    }

    if (chartType === "line") {
        return (
            <ResponsiveContainer width="100%" height={380}>
                <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" tick={{ fill: "#9ca3af", fontSize: 12 }} />
                    <YAxis tickFormatter={formatCurrency} tick={{ fill: "#9ca3af", fontSize: 12 }} />
                    <Tooltip
                        formatter={(value) => [fmtINR(value as number), ""]}
                        contentStyle={tooltipStyle}
                    />
                    <Legend
                        formatter={(value) => (
                            <span style={{ color: "#d1d5db", fontSize: "0.8rem" }}>{value}</span>
                        )}
                    />
                    {selectedYears.map((year) => (
                        <Line
                            key={year}
                            type="monotone"
                            dataKey={year}
                            stroke={YEAR_COLORS[year as YearKey]}
                            strokeWidth={2.5}
                            dot={{ r: 3, fill: YEAR_COLORS[year as YearKey] }}
                            activeDot={{ r: 5 }}
                        />
                    ))}
                </LineChart>
            </ResponsiveContainer>
        );
    }

    // Bar chart (default)
    return (
        <ResponsiveContainer width="100%" height={380}>
            <BarChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" tick={{ fill: "#9ca3af", fontSize: 12 }} />
                <YAxis tickFormatter={formatCurrency} tick={{ fill: "#9ca3af", fontSize: 12 }} />
                <Tooltip
                    formatter={(value) => [fmtINR(value as number), ""]}
                    contentStyle={tooltipStyle}
                    cursor={{ fill: "rgba(99,102,241,0.08)" }}
                />
                <Legend
                    formatter={(value) => (
                        <span style={{ color: "#d1d5db", fontSize: "0.8rem" }}>{value}</span>
                    )}
                />
                {selectedYears.map((year) => (
                    <Bar
                        key={year}
                        dataKey={year}
                        fill={YEAR_COLORS[year as YearKey]}
                        radius={[4, 4, 0, 0]}
                    />
                ))}
            </BarChart>
        </ResponsiveContainer>
    );
}
