import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <div className="space-y-6 md:space-y-8 pb-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <Skeleton className="h-10 w-64 mb-2 rounded-xl bg-white/40 dark:bg-slate-800/40" />
                    <Skeleton className="h-5 w-96 rounded-lg bg-white/40 dark:bg-slate-800/40" />
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="glass-panel p-6 rounded-3xl h-36 flex flex-col justify-between">
                        <div className="flex justify-between items-center">
                            <Skeleton className="h-5 w-24 rounded-lg bg-white/40 dark:bg-slate-800/40" />
                            <Skeleton className="h-8 w-8 rounded-full bg-white/40 dark:bg-slate-800/40" />
                        </div>
                        <Skeleton className="h-8 w-32 rounded-xl bg-white/40 dark:bg-slate-800/40" />
                        <Skeleton className="h-4 w-20 rounded-md bg-white/40 dark:bg-slate-800/40" />
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                <div className="glass-panel rounded-3xl p-6 h-[400px]">
                    <Skeleton className="h-8 w-48 mb-2 rounded-xl bg-white/40 dark:bg-slate-800/40" />
                    <Skeleton className="h-5 w-64 mb-6 rounded-lg bg-white/40 dark:bg-slate-800/40" />
                    <Skeleton className="h-64 w-full rounded-2xl bg-white/40 dark:bg-slate-800/40" />
                </div>
                <div className="glass-panel rounded-3xl p-6 h-[400px]">
                    <Skeleton className="h-8 w-48 mb-2 rounded-xl bg-white/40 dark:bg-slate-800/40" />
                    <Skeleton className="h-5 w-64 mb-6 rounded-lg bg-white/40 dark:bg-slate-800/40" />
                    <Skeleton className="h-64 w-full rounded-2xl bg-white/40 dark:bg-slate-800/40" />
                </div>
            </div>

            {/* Table */}
            <div className="glass-panel rounded-3xl p-6 h-[400px]">
                <div className="flex justify-between mb-6">
                    <div>
                        <Skeleton className="h-8 w-32 mb-2 rounded-xl bg-white/40 dark:bg-slate-800/40" />
                        <Skeleton className="h-5 w-64 rounded-lg bg-white/40 dark:bg-slate-800/40" />
                    </div>
                    <Skeleton className="h-10 w-64 rounded-xl bg-white/40 dark:bg-slate-800/40" />
                </div>
                <div className="space-y-4">
                    {[...Array(5)].map((_, i) => (
                        <Skeleton key={i} className="h-12 w-full rounded-xl bg-white/40 dark:bg-slate-800/40" />
                    ))}
                </div>
            </div>
        </div>
    );
}
