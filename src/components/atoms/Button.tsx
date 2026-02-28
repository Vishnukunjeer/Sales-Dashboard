// ATOM: Button
import { ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps {
    children: ReactNode;
    onClick?: () => void;
    variant?: "primary" | "secondary" | "ghost" | "active";
    size?: "sm" | "md" | "lg";
    className?: string;
    disabled?: boolean;
    type?: "button" | "submit" | "reset";
}

export default function Button({
    children,
    onClick,
    variant = "primary",
    size = "md",
    className,
    disabled = false,
    type = "button",
}: ButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={clsx(
                "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed",
                {
                    "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/20":
                        variant === "primary",
                    "bg-gray-700 text-gray-200 hover:bg-gray-600 border border-gray-600":
                        variant === "secondary",
                    "text-gray-400 hover:text-white hover:bg-gray-700/50":
                        variant === "ghost",
                    "bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 hover:bg-indigo-500/30":
                        variant === "active",
                },
                {
                    "px-2.5 py-1.5 text-xs": size === "sm",
                    "px-4 py-2 text-sm": size === "md",
                    "px-5 py-2.5 text-base": size === "lg",
                },
                className
            )}
        >
            {children}
        </button>
    );
}
