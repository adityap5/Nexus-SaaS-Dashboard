"use client";

import { Variants, motion } from "framer-motion";
import { RevenueChart, SalesAnalyticsChart } from "@/components/dashboard/Charts";

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

export default function AnalyticsPage() {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-6 md:space-y-8 pb-8"
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
                        Analytics Overview
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Detailed metrics and performance data.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <motion.div variants={itemVariants} className="w-full">
                    <RevenueChart />
                </motion.div>
                <motion.div variants={itemVariants} className="w-full">
                    <SalesAnalyticsChart />
                </motion.div>
            </div>
        </motion.div>
    );
}
