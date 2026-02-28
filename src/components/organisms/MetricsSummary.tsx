// ORGANISM: MetricsSummary – Row of KPI stat cards
import StatCard from "@/components/molecules/StatCard";
import { IndianRupee, ShoppingCart, TrendingUp, Target } from "lucide-react";


interface MetricsSummaryProps {
    totalRevenue: number;
    totalUnits: number;
    avgOrderValue: number;
    growthRate: number;
}

export default function MetricsSummary({
    totalRevenue,
    totalUnits,
    avgOrderValue,
    growthRate,
}: MetricsSummaryProps) {
    const fmt = (n: number) =>
        n >= 1_000_000
            ? `₹${(n / 1_000_000).toFixed(2)}M`
            : `₹${(n / 1_000).toFixed(1)}K`;


    return (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard
                title="Total Revenue"
                value={fmt(totalRevenue)}
                subtitle="Across selected years"
                icon={<IndianRupee size={20} />}

                trend="up"
            />
            <StatCard
                title="Total Units Sold"
                value={totalUnits.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}

                subtitle="Orders processed"
                icon={<ShoppingCart size={20} />}
                trend="up"
            />
            <StatCard
                title="Avg. Order Value"
                value={`₹${avgOrderValue.toFixed(2)}`}

                subtitle="Per transaction"
                icon={<Target size={20} />}
                trend="neutral"
            />
            <StatCard
                title="YoY Growth"
                value={`${growthRate >= 0 ? "+" : ""}${growthRate.toFixed(1)}%`}
                subtitle="vs. previous year"
                change={growthRate}
                icon={<TrendingUp size={20} />}
                trend={growthRate >= 0 ? "up" : "down"}
            />
        </div>
    );
}
