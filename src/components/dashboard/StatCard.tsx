"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
    title: string;
    value: string;
    icon: LucideIcon;
    trend: string;
    trendUp?: boolean;
}

export function StatCard({ title, value, icon: Icon, trend, trendUp = true }: StatCardProps) {
    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="glass-card rounded-3xl p-6 group"
        >
            <div className="flex items-center justify-between">
                <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
                    <div className="flex items-baseline gap-2">
                        <h3 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100">{value}</h3>
                    </div>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50/50 text-indigo-600 transition-transform group-hover:scale-110 group-hover:bg-indigo-100">
                    <Icon className="h-6 w-6" />
                </div>
            </div>

            <div className="mt-4 flex items-center text-sm">
                <span
                    className={cn(
                        "flex items-center gap-1 font-medium px-2 py-1 rounded-full text-xs",
                        trendUp
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-rose-50 text-rose-600"
                    )}
                >
                    {trendUp ? "↑" : "↓"} {trend}
                </span>
                <span className="text-slate-400 dark:text-slate-500 ml-2">vs last month</span>
            </div>
        </motion.div>
    );
}
