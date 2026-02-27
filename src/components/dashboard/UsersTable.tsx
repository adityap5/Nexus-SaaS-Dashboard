"use client";

import { useState, useMemo } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { mockUsersList } from "@/lib/mock-data";
import { Search, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

export function UsersTable() {
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const filteredUsers = useMemo(() => {
        return mockUsersList.filter((user) => {
            const query = searchQuery.toLowerCase();
            return (
                user.name.toLowerCase().includes(query) ||
                user.email.toLowerCase().includes(query) ||
                user.role.toLowerCase().includes(query)
            );
        });
    }, [searchQuery]);

    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
        setCurrentPage(1); // Reset to first page on search
    };
    return (
        <div className="glass-panel rounded-3xl p-2 sm:p-6 overflow-hidden flex flex-col w-full">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4 px-2">
                <div>
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Recent Users</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Manage your team members and their account permissions.</p>
                </div>

                <div className="relative w-full sm:w-72">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                    <Input
                        type="search"
                        placeholder="Search users..."
                        value={searchQuery}
                        onChange={handleSearchChange}
                        className="w-full rounded-2xl border-white/40 bg-white/60 pl-10 shadow-sm transition-all focus-visible:bg-white focus-visible:ring-indigo-500/30"
                    />
                </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/60 bg-white/40 backdrop-blur-md w-full overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent border-b-white/40">
                            <TableHead className="font-semibold text-slate-600 dark:text-slate-300">Name</TableHead>
                            <TableHead className="font-semibold text-slate-600 dark:text-slate-300 hidden sm:table-cell">Email</TableHead>
                            <TableHead className="font-semibold text-slate-600 dark:text-slate-300">Status</TableHead>
                            <TableHead className="font-semibold text-slate-600 dark:text-slate-300 hidden md:table-cell">Role</TableHead>
                            <TableHead className="font-semibold text-slate-600 dark:text-slate-300 hidden lg:table-cell">Date</TableHead>
                            <TableHead className="font-semibold text-slate-600 dark:text-slate-300 text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {paginatedUsers.length > 0 ? (
                            paginatedUsers.map((user) => (
                                <TableRow key={user.id} className="hover:bg-white/60 border-b-white/40 transition-colors group">
                                    <TableCell className="font-medium text-slate-800 dark:text-slate-100">
                                        <div className="flex flex-col">
                                            <span>{user.name}</span>
                                            <span className="text-xs text-slate-500 dark:text-slate-400 sm:hidden">{user.email}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-slate-500 dark:text-slate-400 hidden sm:table-cell">{user.email}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant="outline"
                                            className={`rounded-full px-2.5 py-0.5 border-0 ${user.status === "Active" ? "bg-emerald-100 text-emerald-700" :
                                                user.status === "Pending" ? "bg-amber-100 text-amber-700" :
                                                    "bg-rose-100 text-rose-700"
                                                }`}
                                        >
                                            {user.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-slate-500 dark:text-slate-400 hidden md:table-cell">{user.role}</TableCell>
                                    <TableCell className="text-slate-500 dark:text-slate-400 hidden lg:table-cell">{user.date}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                                            <MoreHorizontal className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))) : (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center text-slate-500 dark:text-slate-400">
                                    No users found matching &quot;{searchQuery}&quot;.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            <div className="flex items-center justify-between px-2 mt-4 text-sm text-slate-500 dark:text-slate-400">
                <div>
                    Showing {filteredUsers.length === 0 ? 0 : startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredUsers.length)} of {filteredUsers.length} results
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        className="rounded-xl border-white/60 bg-white/40 hover:bg-white/80"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    >
                        Previous
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        className="rounded-xl border-white/60 bg-white/40 hover:bg-white/80"
                        disabled={currentPage === totalPages || totalPages === 0}
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    >
                        Next
                    </Button>
                </div>
            </div>
        </div>
    );
}
