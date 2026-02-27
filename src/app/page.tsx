"use client";

import { Variants, motion } from "framer-motion";
import { DollarSign, Users, ShoppingCart, Activity } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { RevenueChart, UserGrowthChart, SalesAnalyticsChart } from "@/components/dashboard/Charts";
import { UsersTable } from "@/components/dashboard/UsersTable";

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

export default function Home() {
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
            Welcome back, John
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Here&apos;s what&apos;s happening with your projects today.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <motion.div variants={itemVariants}>
          <StatCard
            title="Total Revenue"
            value="₹45.2L"
            icon={DollarSign}
            trend="20.1%"
            trendUp={true}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Active Users"
            value="+2,350"
            icon={Users}
            trend="180.1%"
            trendUp={true}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Total Orders"
            value="+12,234"
            icon={ShoppingCart}
            trend="19%"
            trendUp={true}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            title="Growth Rate"
            value="+573"
            icon={Activity}
            trend="201%"
            trendUp={true}
          />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-7 gap-4 md:gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-4">
          <RevenueChart />
        </motion.div>
        <motion.div variants={itemVariants} className="lg:col-span-3">
          <UserGrowthChart />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-7 gap-4 md:gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-3 lg:order-2">
          <SalesAnalyticsChart />
        </motion.div>
        <motion.div variants={itemVariants} className="lg:col-span-4 lg:order-1 flex">
          <UsersTable />
        </motion.div>
      </div>

    </motion.div>
  );
}
