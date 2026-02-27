import { Skeleton } from "@/components/ui/skeleton";

export default function UsersLoading() {
    return (
        <div className="space-y-6 md:space-y-8 pb-8 h-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <Skeleton className="h-10 w-72 mb-2 rounded-xl bg-white/40 dark:bg-slate-800/40" />
                    <Skeleton className="h-5 w-96 rounded-lg bg-white/40 dark:bg-slate-800/40" />
                </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 h-[600px]">
                <div className="flex justify-between mb-8 pb-4 border-b border-white/20 dark:border-white/10">
                    <div>
                        <Skeleton className="h-8 w-48 mb-2 rounded-xl bg-white/40 dark:bg-slate-800/40" />
                        <Skeleton className="h-5 w-80 rounded-lg bg-white/40 dark:bg-slate-800/40" />
                    </div>
                    <Skeleton className="h-10 w-72 rounded-xl bg-white/40 dark:bg-slate-800/40" />
                </div>
                <div className="space-y-6 mt-4">
                    {[...Array(6)].map((_, i) => (
                        <Skeleton key={i} className="h-14 w-full rounded-xl bg-white/40 dark:bg-slate-800/40" />
                    ))}
                </div>
            </div>
        </div>
    );
}
