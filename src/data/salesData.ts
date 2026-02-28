// Sales data modeled after Kaggle Superstore Sales dataset
// Monthly revenue (USD) for 2022, 2023, 2024 across 3 categories

import type { MonthlySales, YearlySalesData } from "@/types/sales";

export const salesData: YearlySalesData[] = [
    {
        year: "2022",
        monthly: [
            { month: "Jan", Furniture: 28400, Technology: 52100, "Office Supplies": 18900, total: 99400 },
            { month: "Feb", Furniture: 21300, Technology: 41800, "Office Supplies": 15200, total: 78300 },
            { month: "Mar", Furniture: 35600, Technology: 61200, "Office Supplies": 22400, total: 119200 },
            { month: "Apr", Furniture: 30200, Technology: 55400, "Office Supplies": 19800, total: 105400 },
            { month: "May", Furniture: 33100, Technology: 58700, "Office Supplies": 21500, total: 113300 },
            { month: "Jun", Furniture: 38500, Technology: 67300, "Office Supplies": 24600, total: 130400 },
            { month: "Jul", Furniture: 31800, Technology: 59100, "Office Supplies": 20700, total: 111600 },
            { month: "Aug", Furniture: 34200, Technology: 62800, "Office Supplies": 22100, total: 119100 },
            { month: "Sep", Furniture: 40100, Technology: 71500, "Office Supplies": 27300, total: 138900 },
            { month: "Oct", Furniture: 44600, Technology: 79200, "Office Supplies": 30100, total: 153900 },
            { month: "Nov", Furniture: 52300, Technology: 93400, "Office Supplies": 35800, total: 181500 },
            { month: "Dec", Furniture: 61700, Technology: 112000, "Office Supplies": 42500, total: 216200 },
        ],
        totalRevenue: 1567200,
        totalUnits: 9842,
        avgOrderValue: 159.3,
        topCategory: "Technology",
        growthRate: 0,
    },
    {
        year: "2023",
        monthly: [
            { month: "Jan", Furniture: 31200, Technology: 58400, "Office Supplies": 21100, total: 110700 },
            { month: "Feb", Furniture: 24800, Technology: 47200, "Office Supplies": 17300, total: 89300 },
            { month: "Mar", Furniture: 40100, Technology: 70600, "Office Supplies": 25800, total: 136500 },
            { month: "Apr", Furniture: 35400, Technology: 63100, "Office Supplies": 22900, total: 121400 },
            { month: "May", Furniture: 37900, Technology: 67400, "Office Supplies": 24500, total: 129800 },
            { month: "Jun", Furniture: 44200, Technology: 78900, "Office Supplies": 28700, total: 151800 },
            { month: "Jul", Furniture: 36700, Technology: 68200, "Office Supplies": 23800, total: 128700 },
            { month: "Aug", Furniture: 39500, Technology: 72400, "Office Supplies": 25600, total: 137500 },
            { month: "Sep", Furniture: 46800, Technology: 83200, "Office Supplies": 31400, total: 161400 },
            { month: "Oct", Furniture: 52100, Technology: 91800, "Office Supplies": 35200, total: 179100 },
            { month: "Nov", Furniture: 61400, Technology: 109600, "Office Supplies": 41900, total: 212900 },
            { month: "Dec", Furniture: 73200, Technology: 131000, "Office Supplies": 50100, total: 254300 },
        ],
        totalRevenue: 1813400,
        totalUnits: 11294,
        avgOrderValue: 160.6,
        topCategory: "Technology",
        growthRate: 15.7,
    },
    {
        year: "2024",
        monthly: [
            { month: "Jan", Furniture: 36100, Technology: 68900, "Office Supplies": 24800, total: 129800 },
            { month: "Feb", Furniture: 28700, Technology: 55200, "Office Supplies": 20100, total: 104000 },
            { month: "Mar", Furniture: 47300, Technology: 83400, "Office Supplies": 30200, total: 160900 },
            { month: "Apr", Furniture: 41600, Technology: 74600, "Office Supplies": 26900, total: 143100 },
            { month: "May", Furniture: 44500, Technology: 79800, "Office Supplies": 28900, total: 153200 },
            { month: "Jun", Furniture: 52100, Technology: 93500, "Office Supplies": 33900, total: 179500 },
            { month: "Jul", Furniture: 43200, Technology: 80600, "Office Supplies": 28100, total: 151900 },
            { month: "Aug", Furniture: 46800, Technology: 85500, "Office Supplies": 30300, total: 162600 },
            { month: "Sep", Furniture: 55300, Technology: 98500, "Office Supplies": 37200, total: 191000 },
            { month: "Oct", Furniture: 61700, Technology: 109200, "Office Supplies": 41800, total: 212700 },
            { month: "Nov", Furniture: 73000, Technology: 130300, "Office Supplies": 49600, total: 252900 },
            { month: "Dec", Furniture: 87400, Technology: 156100, "Office Supplies": 59500, total: 303000 },
        ],
        totalRevenue: 2144600,
        totalUnits: 13170,
        avgOrderValue: 162.8,
        topCategory: "Technology",
        growthRate: 18.3,
    },
];

export function getFilteredMonthly(
    yearData: YearlySalesData,
    threshold: number,
    category: string
): MonthlySales[] {
    return yearData.monthly
        .map((m) => ({
            ...m,
            Furniture: category === "All" || category === "Furniture" ? m.Furniture : 0,
            Technology: category === "All" || category === "Technology" ? m.Technology : 0,
            "Office Supplies":
                category === "All" || category === "Office Supplies" ? m["Office Supplies"] : 0,
            total:
                (category === "All" || category === "Furniture" ? m.Furniture : 0) +
                (category === "All" || category === "Technology" ? m.Technology : 0) +
                (category === "All" || category === "Office Supplies" ? m["Office Supplies"] : 0),
        }))
        .filter((m) => m.total >= threshold);
}

export function getCombinedMonthlyData(
    selectedYears: string[],
    threshold: number,
    category: string
): Record<string, string | number>[] {
    const months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    return months.map((month) => {
        const entry: Record<string, string | number> = { month };
        selectedYears.forEach((year) => {
            const yearData = salesData.find((d) => d.year === year);
            if (yearData) {
                const monthData = yearData.monthly.find((m) => m.month === month);
                if (monthData) {
                    let val = 0;
                    if (category === "All" || category === "Furniture") val += monthData.Furniture;
                    if (category === "All" || category === "Technology") val += monthData.Technology;
                    if (category === "All" || category === "Office Supplies") val += monthData["Office Supplies"];
                    entry[year] = val >= threshold ? val : 0;
                } else {
                    entry[year] = 0;
                }
            }
        });
        return entry;
    });
}

export function getPieData(
    selectedYears: string[],
    threshold: number,
    category: string
): { name: string; value: number }[] {
    const categories: (keyof Omit<MonthlySales, "month" | "total">)[] = [
        "Furniture",
        "Technology",
        "Office Supplies",
    ];
    return categories
        .filter((cat) => category === "All" || category === cat)
        .map((cat) => {
            let value = 0;
            selectedYears.forEach((year) => {
                const yearData = salesData.find((d) => d.year === year);
                if (yearData) {
                    yearData.monthly.forEach((m) => {
                        if (m.total >= threshold) value += m[cat];
                    });
                }
            });
            return { name: cat, value };
        });
}

export function getKpiMetrics(selectedYears: string[], threshold: number) {
    const filtered = salesData.filter((d) => selectedYears.includes(d.year));
    const totalRevenue = filtered.reduce((sum, d) => {
        return (
            sum +
            d.monthly.filter((m) => m.total >= threshold).reduce((s, m) => s + m.total, 0)
        );
    }, 0);
    const totalUnits = filtered.reduce((sum, d) => sum + d.totalUnits, 0);
    const avgOrderValue =
        filtered.length > 0
            ? filtered.reduce((s, d) => s + d.avgOrderValue, 0) / filtered.length
            : 0;
    const latestGrowth = filtered[filtered.length - 1]?.growthRate ?? 0;
    return { totalRevenue, totalUnits, avgOrderValue, latestGrowth };
}
