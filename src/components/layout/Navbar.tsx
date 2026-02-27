"use client";

import { Bell, Search, User, Settings, CreditCard, LogOut, CheckCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/theme-toggle";

const mockNotifications = [
    { id: 1, title: "New user registered", message: "Rahul Sharma just signed up.", time: "2 min ago", unread: true },
    { id: 2, title: "Report generated", message: "Your weekly analytics report is ready.", time: "1 hour ago", unread: true },
    { id: 3, title: "Subscription renewed", message: "Nexus Pro plan renewed successfully.", time: "1 day ago", unread: false },
];

export function Navbar() {
    return (
        <header className="sticky top-0 z-30 flex h-24 w-full items-center px-4 md:px-8 pt-4">
            <div className="flex h-16 w-full items-center justify-between rounded-3xl glass-panel px-4 lg:px-6">

                {/* Left Side: Search */}
                <div className="flex w-full max-w-sm items-center gap-2">
                    <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                        <Input
                            type="search"
                            placeholder="Search anything..."
                            className="w-full rounded-2xl border-white/40 bg-white/40 pl-10 pr-4 shadow-sm backdrop-blur-md transition-all focus-visible:bg-white/80 focus-visible:ring-indigo-500/30 text-sm"
                        />
                    </div>
                </div>

                {/* Right Side: Actions & Profile */}
                <div className="flex items-center gap-4">
                    <ThemeToggle />

                    <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="relative h-10 w-10 rounded-2xl bg-white/40 text-slate-500 dark:text-slate-400 hover:bg-white/80 hover:text-indigo-600 transition-all focus-visible:ring-indigo-500/30"
                            >
                                <Bell className="h-5 w-5" />
                                <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_8px_0_rgba(244,63,94,0.6)]"></span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent className="w-[400px] sm:w-[540px] glass-panel border-l border-white/40 sm:rounded-l-3xl p-6 flex flex-col">
                            <SheetHeader className="mb-6">
                                <SheetTitle className="text-2xl font-bold text-slate-800 dark:text-slate-100">Notifications</SheetTitle>
                                <SheetDescription>
                                    You have 2 unread messages.
                                </SheetDescription>
                            </SheetHeader>
                            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                                {mockNotifications.map((notif) => (
                                    <div key={notif.id} className={`p-4 rounded-2xl transition-colors ${notif.unread ? 'glass bg-white/80 shadow-sm border-indigo-100' : 'bg-transparent border border-transparent'}`}>
                                        <div className="flex gap-4">
                                            <div className="mt-1">
                                                {notif.unread ? <div className="h-2 w-2 rounded-full bg-indigo-500" /> : <div className="h-2 w-2 rounded-full bg-slate-300" />}
                                            </div>
                                            <div>
                                                <h4 className={`text-sm font-semibold ${notif.unread ? 'text-slate-800 dark:text-slate-100' : 'text-slate-600 dark:text-slate-300'}`}>{notif.title}</h4>
                                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{notif.message}</p>
                                                <span className="text-xs text-slate-400 dark:text-slate-500 mt-2 block">{notif.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Separator className="my-4 bg-white/60" />
                            <Button variant="outline" className="w-full rounded-2xl border-indigo-200 text-indigo-700 hover:bg-indigo-50">
                                <CheckCircle className="mr-2 h-4 w-4" /> Mark all as read
                            </Button>
                        </SheetContent>
                    </Sheet>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="relative h-10 w-10 rounded-xl p-0 transition-transform hover:scale-105">
                                <Avatar className="h-10 w-10 border-2 border-white/50 shadow-sm transition-all hover:border-indigo-200">
                                    <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="@user" />
                                    <AvatarFallback className="bg-indigo-100 text-indigo-700">RS</AvatarFallback>
                                </Avatar>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-64 rounded-2xl border-white/50 bg-white/80 p-2 backdrop-blur-xl shadow-xl" align="end" forceMount>
                            <DropdownMenuLabel className="font-normal p-3">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium leading-none text-slate-800 dark:text-slate-100">Rahul Sharma</p>
                                    <p className="text-xs leading-none text-slate-500 dark:text-slate-400 z-[1] relative mt-1">rahul.sharma@example.com</p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator className="bg-slate-200" />
                            <Link href="/settings">
                                <DropdownMenuItem className="rounded-xl p-3 focus:bg-indigo-50 focus:text-indigo-700 cursor-pointer">
                                    <User className="mr-2 h-4 w-4 text-slate-500 dark:text-slate-400" /> Profile
                                </DropdownMenuItem>
                            </Link>
                            <Link href="/settings">
                                <DropdownMenuItem className="rounded-xl p-3 focus:bg-indigo-50 focus:text-indigo-700 cursor-pointer">
                                    <CreditCard className="mr-2 h-4 w-4 text-slate-500 dark:text-slate-400" /> Billing
                                </DropdownMenuItem>
                            </Link>
                            <Link href="/settings">
                                <DropdownMenuItem className="rounded-xl p-3 focus:bg-indigo-50 focus:text-indigo-700 cursor-pointer">
                                    <Settings className="mr-2 h-4 w-4 text-slate-500 dark:text-slate-400" /> Settings
                                </DropdownMenuItem>
                            </Link>
                            <DropdownMenuSeparator className="bg-slate-200" />
                            <DropdownMenuItem className="rounded-xl p-3 focus:bg-red-50 focus:text-red-700 cursor-pointer text-red-600">
                                <LogOut className="mr-2 h-4 w-4 text-red-500" /> Log out
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    );
}
