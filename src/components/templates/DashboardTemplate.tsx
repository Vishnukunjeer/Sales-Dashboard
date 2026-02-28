// TEMPLATE: DashboardTemplate – Main layout wrapper
import { ReactNode } from "react";

interface DashboardTemplateProps {
    children: ReactNode;
}

export default function DashboardTemplate({ children }: DashboardTemplateProps) {
    return (
        <div className="min-h-screen bg-gray-950 text-white">
            {/* Header / Navbar */}
            <header className="sticky top-0 z-50 border-b border-gray-800/80 bg-gray-950/80 backdrop-blur-md">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        {/* Logo Mark */}
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 shadow-lg shadow-indigo-500/40">
                            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-white" stroke="currentColor" strokeWidth={2}>
                                <path d="M3 3v18h18M7 16l4-4 4 4 5-5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <span className="text-base font-bold tracking-tight text-white">SalesInsight</span>
                        <span className="hidden rounded-full bg-indigo-500/10 px-2 py-0.5 text-xs font-medium text-indigo-400 ring-1 ring-inset ring-indigo-500/20 sm:inline">
                            Dashboard
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-500">Data: Superstore 2022–2024</span>
                        <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" title="Live" />
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {children}
            </main>

            {/* Footer */}
            <footer className="mt-12 border-t border-gray-800 py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-xs text-gray-600">
                        SalesInsight Dashboard • Data modeled after Kaggle Superstore Sales Dataset • Built with Next.js 15
                    </p>
                </div>
            </footer>
        </div>
    );
}
