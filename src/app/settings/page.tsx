"use client";

import { Variants, motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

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

export default function SettingsPage() {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-6 md:space-y-8 pb-8 max-w-5xl mx-auto"
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
                        Settings
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your account settings and preferences.</p>
                </div>
            </div>

            <motion.div variants={itemVariants}>
                <Tabs defaultValue="general" className="w-full">
                    <TabsList className="glass mb-8 p-1 rounded-2xl">
                        <TabsTrigger value="general" className="rounded-xl data-[state=active]:bg-white/80 data-[state=active]:shadow-sm">General</TabsTrigger>
                        <TabsTrigger value="notifications" className="rounded-xl data-[state=active]:bg-white/80 data-[state=active]:shadow-sm">Notifications</TabsTrigger>
                        <TabsTrigger value="billing" className="rounded-xl data-[state=active]:bg-white/80 data-[state=active]:shadow-sm">Billing</TabsTrigger>
                    </TabsList>

                    <TabsContent value="general">
                        <Card className="glass-panel border-0 shadow-none">
                            <CardHeader>
                                <CardTitle>Profile Details</CardTitle>
                                <CardDescription>Update your personal information and email address.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="first-name">First Name</Label>
                                        <Input id="first-name" defaultValue="John" className="glass bg-white/40" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="last-name">Last Name</Label>
                                        <Input id="last-name" defaultValue="Doe" className="glass bg-white/40" />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input id="email" type="email" defaultValue="john.doe@example.com" className="glass bg-white/40" />
                                    </div>
                                </div>
                                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-8">Save Changes</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="notifications">
                        <Card className="glass-panel border-0 shadow-none">
                            <CardHeader>
                                <CardTitle>Communication Preferences</CardTitle>
                                <CardDescription>Choose what updates you want to receive.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-4 rounded-2xl glass bg-white/40">
                                        <div className="space-y-0.5">
                                            <Label className="text-base">Marketing Emails</Label>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Receive emails about new features and updates.</p>
                                        </div>
                                        <Switch defaultChecked />
                                    </div>
                                    <div className="flex items-center justify-between p-4 rounded-2xl glass bg-white/40">
                                        <div className="space-y-0.5">
                                            <Label className="text-base">Security Alerts</Label>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Receive notifications about security on your account.</p>
                                        </div>
                                        <Switch defaultChecked disabled />
                                    </div>
                                    <div className="flex items-center justify-between p-4 rounded-2xl glass bg-white/40">
                                        <div className="space-y-0.5">
                                            <Label className="text-base">Weekly Reports</Label>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Receive a weekly summary of your analytics.</p>
                                        </div>
                                        <Switch />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="billing">
                        <Card className="glass-panel border-0 shadow-none">
                            <CardHeader>
                                <CardTitle>Subscription Plan</CardTitle>
                                <CardDescription>Manage your current subscription and billing information.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="p-6 rounded-2xl glass bg-white/40 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                    <div>
                                        <h3 className="text-lg font-semibold flex items-center gap-2">Nexus Pro <span className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full">Active</span></h3>
                                        <p className="text-slate-500 dark:text-slate-400 mt-1">Next payment of ₹4,999 due on March 15th, 2024</p>
                                    </div>
                                    <Button variant="outline" className="rounded-xl border-indigo-200 text-indigo-700 hover:bg-indigo-50">Manage Subscription</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                </Tabs>
            </motion.div>
        </motion.div>
    );
}
