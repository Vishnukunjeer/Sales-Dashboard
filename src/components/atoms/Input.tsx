// ATOM: Input
import { InputHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    hint?: string;
    error?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, hint, error, leftIcon, rightIcon, className, ...props }, ref) => {
        return (
            <div className="flex flex-col gap-1.5">
                {label && (
                    <label className="text-sm font-medium text-gray-300">{label}</label>
                )}
                <div className="relative">
                    {leftIcon && (
                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                            {leftIcon}
                        </span>
                    )}
                    <input
                        ref={ref}
                        className={clsx(
                            "block w-full rounded-lg border border-gray-600 bg-gray-800 text-sm text-white placeholder-gray-500 shadow-sm transition-colors",
                            "focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500",
                            leftIcon ? "pl-9" : "pl-3",
                            rightIcon ? "pr-9" : "pr-3",
                            "py-2",
                            error && "border-red-500 focus:border-red-500 focus:ring-red-500",
                            className
                        )}
                        {...props}
                    />
                    {rightIcon && (
                        <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
                            {rightIcon}
                        </span>
                    )}
                </div>
                {hint && !error && <p className="text-xs text-gray-500">{hint}</p>}
                {error && <p className="text-xs text-red-400">{error}</p>}
            </div>
        );
    }
);

Input.displayName = "Input";
export default Input;
