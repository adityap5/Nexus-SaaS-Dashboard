"use client";

import { motion } from "framer-motion";
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { mockRevenueData, mockSalesData, mockUserGrowth, formatINRLarge } from "@/lib/mock-data";

export function RevenueChart() {
    return (
        <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="glass-panel rounded-3xl p-6 h-[400px] flex flex-col"
        >
            <div className="mb-6">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Revenue Overview</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Monthly revenue for the current year</p>
            </div>
            <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockRevenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis
                            dataKey="name"
                            stroke="#94a3b8"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke="#94a3b8"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => formatINRLarge(value)}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "rgba(255, 255, 255, 0.9)",
                                borderRadius: "16px",
                                border: "1px solid rgba(255, 255, 255, 0.4)",
                                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                                backdropFilter: "blur(12px)",
                            }}
                            itemStyle={{ color: "#1e293b", fontWeight: 600 }}
                        />
                        <Area
                            type="monotone"
                            dataKey="total"
                            stroke="#6366f1"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorTotal)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}

export function UserGrowthChart() {
    return (
        <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="glass-panel rounded-3xl p-6 h-[400px] flex flex-col"
        >
            <div className="mb-6">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">User Growth</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Weekly active users</p>
            </div>
            <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mockUserGrowth} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis
                            dataKey="name"
                            stroke="#94a3b8"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke="#94a3b8"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip
                            cursor={{ fill: "rgba(226, 232, 240, 0.4)" }}
                            contentStyle={{
                                backgroundColor: "rgba(255, 255, 255, 0.9)",
                                borderRadius: "16px",
                                border: "1px solid rgba(255, 255, 255, 0.4)",
                                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                                backdropFilter: "blur(12px)",
                            }}
                            itemStyle={{ color: "#1e293b", fontWeight: 600 }}
                        />
                        <Bar
                            dataKey="users"
                            fill="#8b5cf6"
                            radius={[6, 6, 0, 0]}
                            barSize={40}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}

export function SalesAnalyticsChart() {
    return (
        <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="glass-panel rounded-3xl p-6 h-[400px] flex flex-col"
        >
            <div className="mb-6">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Sales Analytics</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Sales vs Profit overview</p>
            </div>
            <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockSalesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis
                            dataKey="name"
                            stroke="#94a3b8"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke="#94a3b8"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => formatINRLarge(value)}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "rgba(255, 255, 255, 0.9)",
                                borderRadius: "16px",
                                border: "1px solid rgba(255, 255, 255, 0.4)",
                                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                                backdropFilter: "blur(12px)",
                            }}
                            itemStyle={{ fontWeight: 600 }}
                        />
                        <Line
                            type="monotone"
                            dataKey="sales"
                            stroke="#a855f7"
                            strokeWidth={3}
                            dot={{ r: 4, fill: "#a855f7", strokeWidth: 2, stroke: "#fff" }}
                            activeDot={{ r: 6 }}
                        />
                        <Line
                            type="monotone"
                            dataKey="profit"
                            stroke="#10b981"
                            strokeWidth={3}
                            dot={{ r: 4, fill: "#10b981", strokeWidth: 2, stroke: "#fff" }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}
