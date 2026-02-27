import { Skeleton } from "@/components/ui/skeleton";

export default function AnalyticsLoading() {
    return (
        <div className="space-y-6 md:space-y-8 pb-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <Skeleton className="h-10 w-72 mb-2 rounded-xl bg-white/40 dark:bg-slate-800/40" />
                    <Skeleton className="h-5 w-80 rounded-lg bg-white/40 dark:bg-slate-800/40" />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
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
        </div>
    );
}
