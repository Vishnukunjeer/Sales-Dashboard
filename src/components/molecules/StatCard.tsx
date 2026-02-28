// MOLECULE: StatCard
import Card from "@/components/atoms/Card";
import Badge from "@/components/atoms/Badge";
import clsx from "clsx";

interface StatCardProps {
    title: string;
    value: string;
    subtitle?: string;
    change?: number; // % change
    icon: React.ReactNode;
    trend?: "up" | "down" | "neutral";
}

export default function StatCard({
    title,
    value,
    subtitle,
    change,
    icon,
    trend = "neutral",
}: StatCardProps) {
    const trendColor =
        trend === "up" ? "green" : trend === "down" ? "red" : "gray";
    const changeLabel =
        change !== undefined
            ? `${change >= 0 ? "+" : ""}${change.toFixed(1)}% YoY`
            : undefined;

    return (
        <Card className="flex flex-col gap-4 hover:border-gray-600/50 transition-colors duration-200" glow>
            <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                    <span className="text-xs font-medium uppercase tracking-widest text-gray-500">
                        {title}
                    </span>
                    <span className="text-3xl font-bold text-white tracking-tight">{value}</span>
                    {subtitle && (
                        <span className="text-xs text-gray-500">{subtitle}</span>
                    )}
                </div>
                <div
                    className={clsx(
                        "flex h-10 w-10 items-center justify-center rounded-lg",
                        trend === "up" ? "bg-emerald-500/10 text-emerald-400" :
                            trend === "down" ? "bg-red-500/10 text-red-400" :
                                "bg-indigo-500/10 text-indigo-400"
                    )}
                >
                    {icon}
                </div>
            </div>
            {changeLabel && (
                <Badge label={changeLabel} color={trendColor} />
            )}
        </Card>
    );
}
