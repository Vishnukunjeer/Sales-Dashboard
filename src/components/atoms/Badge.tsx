// ATOM: Badge
import clsx from "clsx";

interface BadgeProps {
    label: string;
    color?: "indigo" | "green" | "yellow" | "red" | "gray" | "teal";
}

const colorMap: Record<string, string> = {
    indigo: "bg-indigo-500/15 text-indigo-300 ring-indigo-500/30",
    green: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30",
    yellow: "bg-amber-500/15 text-amber-300 ring-amber-500/30",
    red: "bg-red-500/15 text-red-300 ring-red-500/30",
    gray: "bg-gray-500/15 text-gray-400 ring-gray-500/30",
    teal: "bg-teal-500/15 text-teal-300 ring-teal-500/30",
};

export default function Badge({ label, color = "indigo" }: BadgeProps) {
    return (
        <span
            className={clsx(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
                colorMap[color]
            )}
        >
            {label}
        </span>
    );
}
