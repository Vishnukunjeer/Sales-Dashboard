// ORGANISM: SalesTable – Monthly breakdown table
"use client";

import { salesData } from "@/data/salesData";
import Card from "@/components/atoms/Card";
import Badge from "@/components/atoms/Badge";
import type { YearKey } from "@/types/sales";

interface SalesTableProps {
    selectedYears: YearKey[];
    threshold: number;
    category: string;
}

// Locale-independent INR formatter – avoids SSR/client hydration mismatch
const fmt = (n: number) => `₹${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;



export default function SalesTable({
    selectedYears,
    threshold,
    category,
}: SalesTableProps) {
    const filtered = salesData.filter((d) => selectedYears.includes(d.year));

    return (
        <Card padding="sm">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-400">
                Monthly Breakdown
            </h3>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-sm">
                    <thead>
                        <tr className="border-b border-gray-700">
                            <th className="py-3 pr-4 text-left font-medium text-gray-400">Month</th>
                            <th className="py-3 pr-4 text-left font-medium text-gray-400">Year</th>
                            {(category === "All" || category === "Furniture") && (
                                <th className="py-3 pr-4 text-right font-medium text-amber-400">Furniture</th>
                            )}
                            {(category === "All" || category === "Technology") && (
                                <th className="py-3 pr-4 text-right font-medium text-indigo-400">Technology</th>
                            )}
                            {(category === "All" || category === "Office Supplies") && (
                                <th className="py-3 pr-4 text-right font-medium text-teal-400">Office Supplies</th>
                            )}
                            <th className="py-3 text-right font-medium text-gray-300">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((yearData) =>
                            yearData.monthly
                                .filter((m) => m.total >= threshold)
                                .map((m, idx) => (
                                    <tr
                                        key={`${yearData.year}-${m.month}`}
                                        className="border-b border-gray-700/50 hover:bg-gray-700/20 transition-colors"
                                    >
                                        <td className="py-2.5 pr-4 text-gray-300">{m.month}</td>
                                        <td className="py-2.5 pr-4">
                                            <Badge
                                                label={yearData.year}
                                                color={
                                                    yearData.year === "2024"
                                                        ? "yellow"
                                                        : yearData.year === "2023"
                                                            ? "teal"
                                                            : "indigo"
                                                }
                                            />
                                        </td>
                                        {(category === "All" || category === "Furniture") && (
                                            <td className="py-2.5 pr-4 text-right text-gray-300">{fmt(m.Furniture)}</td>
                                        )}
                                        {(category === "All" || category === "Technology") && (
                                            <td className="py-2.5 pr-4 text-right text-gray-300">{fmt(m.Technology)}</td>
                                        )}
                                        {(category === "All" || category === "Office Supplies") && (
                                            <td className="py-2.5 pr-4 text-right text-gray-300">{fmt(m["Office Supplies"])}</td>
                                        )}
                                        <td className="py-2.5 text-right font-semibold text-white">{fmt(m.total)}</td>
                                    </tr>
                                ))
                        )}
                    </tbody>
                    <tfoot>
                        <tr className="border-t border-gray-600">
                            <td colSpan={2} className="pt-3 text-xs text-gray-500">
                                {filtered.reduce(
                                    (sum, d) => sum + d.monthly.filter((m) => m.total >= threshold).length,
                                    0
                                )}{" "}
                                rows shown (threshold ≥ ₹{Math.round(threshold).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")})


                            </td>
                            <td
                                colSpan={
                                    (category === "All" ? 3 : 1) + 1
                                }
                                className="pt-3 text-right font-bold text-white"
                            >
                                {fmt(
                                    filtered.reduce(
                                        (sum, d) =>
                                            sum +
                                            d.monthly
                                                .filter((m) => m.total >= threshold)
                                                .reduce((s, m) => {
                                                    let v = 0;
                                                    if (category === "All" || category === "Furniture") v += m.Furniture;
                                                    if (category === "All" || category === "Technology") v += m.Technology;
                                                    if (category === "All" || category === "Office Supplies") v += m["Office Supplies"];
                                                    return s + v;
                                                }, 0),
                                        0
                                    )
                                )}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </Card>
    );
}
