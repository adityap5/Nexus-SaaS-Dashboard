import { Skeleton } from "@/components/ui/skeleton";

export default function SettingsLoading() {
    return (
        <div className="space-y-6 md:space-y-8 pb-8 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <Skeleton className="h-10 w-48 mb-2 rounded-xl bg-white/40 dark:bg-slate-800/40" />
                    <Skeleton className="h-5 w-80 rounded-lg bg-white/40 dark:bg-slate-800/40" />
                </div>
            </div>

            <div>
                <Skeleton className="w-full h-12 mb-8 rounded-2xl bg-white/40 dark:bg-slate-800/40" />

                <div className="glass-panel rounded-3xl p-6">
                    <Skeleton className="h-8 w-48 mb-2 rounded-xl bg-white/40 dark:bg-slate-800/40" />
                    <Skeleton className="h-5 w-72 mb-8 rounded-lg bg-white/40 dark:bg-slate-800/40" />

                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Skeleton className="h-5 w-24 rounded-md bg-white/40 dark:bg-slate-800/40" />
                                <Skeleton className="h-10 w-full rounded-xl bg-white/40 dark:bg-slate-800/40" />
                            </div>
                            <div className="space-y-2">
                                <Skeleton className="h-5 w-24 rounded-md bg-white/40 dark:bg-slate-800/40" />
                                <Skeleton className="h-10 w-full rounded-xl bg-white/40 dark:bg-slate-800/40" />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Skeleton className="h-5 w-24 rounded-md bg-white/40 dark:bg-slate-800/40" />
                                <Skeleton className="h-10 w-full rounded-xl bg-white/40 dark:bg-slate-800/40" />
                            </div>
                        </div>
                        <Skeleton className="h-12 w-48 mt-4 rounded-xl bg-white/40 dark:bg-slate-800/40" />
                    </div>
                </div>
            </div>
        </div>
    );
}
