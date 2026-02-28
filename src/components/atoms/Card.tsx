// ATOM: Card
import { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
    children: ReactNode;
    className?: string;
    glow?: boolean;
    padding?: "sm" | "md" | "lg";
}

export default function Card({
    children,
    className,
    glow = false,
    padding = "md",
}: CardProps) {
    return (
        <div
            className={clsx(
                "rounded-xl border border-gray-700/50 bg-gray-800/50 backdrop-blur-sm",
                glow && "shadow-lg shadow-indigo-500/5 ring-1 ring-indigo-500/10",
                {
                    "p-4": padding === "sm",
                    "p-6": padding === "md",
                    "p-8": padding === "lg",
                },
                className
            )}
        >
            {children}
        </div>
    );
}
