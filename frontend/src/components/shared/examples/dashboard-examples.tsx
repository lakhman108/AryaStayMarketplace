'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Users,
    Home,
    Calendar,
    DollarSign,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';
import { ChartExamples } from './chart-examples';

export function DashboardExamples() {
    return (
        <div className="space-y-8 pb-12">
            {/* Stats Overview */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-border/40 shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$128,430</div>
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <span className="text-emerald-500 font-semibold flex items-center">
                                <ArrowUpRight className="w-3 h-3" /> +12%
                            </span>
                            from last month
                        </p>
                    </CardContent>
                </Card>

                <Card className="border-border/40 shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium">Active Bookings</CardTitle>
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">452</div>
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <span className="text-emerald-500 font-semibold flex items-center">
                                <ArrowUpRight className="w-3 h-3" /> +8%
                            </span>
                            from last week
                        </p>
                    </CardContent>
                </Card>

                <Card className="border-border/40 shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium">New Guests</CardTitle>
                        <Users className="w-4 h-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+2,350</div>
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <span className="text-rose-500 font-semibold flex items-center">
                                <ArrowDownRight className="w-3 h-3" /> -2%
                            </span>
                            from average
                        </p>
                    </CardContent>
                </Card>

                <Card className="border-border/40 shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium">Property Status</CardTitle>
                        <Home className="w-4 h-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">94.2%</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Available: 12 units
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Performance Charts Integration */}
            <div className="mt-8">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-bold tracking-tight">Analytics Overview</h2>
                        <p className="text-sm text-muted-foreground">Market trends and guest satisfaction metrics</p>
                    </div>
                    <Button variant="outline" size="sm" className="gap-2">
                        <Calendar className="w-4 h-4" />
                        Last 30 Days
                    </Button>
                </div>
                <ChartExamples />
            </div>

            {/* Recent Activities & Properties */}
            <div className="grid gap-6 md:grid-cols-3 mt-8">
                <Card className="md:col-span-2 border-border/40">
                    <CardHeader>
                        <CardTitle>Recent Bookings</CardTitle>
                        <CardDescription>You have 3 new bookings today.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {[
                                { user: "Sophia Miller", property: "Zen Retreat Villa", date: "today", status: "confirmed", amount: "$1,200" },
                                { user: "Jackson Lee", property: "Oceanfront Loft", date: "2 hours ago", status: "pending", amount: "$850" },
                                { user: "Emma Wilson", property: "Mountain Chalet", date: "5 hours ago", status: "confirmed", amount: "$2,400" },
                            ].map((booking) => (
                                <div key={`${booking.user}-${booking.property}`} className="flex items-center justify-between group">
                                    <div className="flex items-center gap-4">
                                        <div className="size-10 rounded-full bg-brand-cream/30 flex items-center justify-center font-bold text-brand-primary">
                                            {booking.user[0]}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-foreground">{booking.user}</p>
                                            <p className="text-xs text-muted-foreground">{booking.property} • {booking.date}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-foreground">{booking.amount}</p>
                                        <Badge variant={booking.status === 'confirmed' ? 'outline' : 'secondary'} className="text-[10px] h-5">
                                            {booking.status}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Button variant="ghost" className="w-full mt-6 text-sm text-muted-foreground">View all bookings</Button>
                    </CardContent>
                </Card>

                <Card className="border-border/40">
                    <CardHeader>
                        <CardTitle>Peak Locations</CardTitle>
                        <CardDescription>Top performing regions</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {[
                            { name: "Bali, Indonesia", value: 85, color: "bg-secondary" },
                            { name: "Kyoto, Japan", value: 72, color: "bg-primary" },
                            { name: "Santorini, Greece", value: 64, color: "bg-secondary/70" },
                            { name: "Tulum, Mexico", value: 45, color: "bg-muted-foreground/30" },
                        ].map((loc) => (
                            <div key={loc.name} className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium">{loc.name}</span>
                                    <span className="text-muted-foreground">{loc.value}%</span>
                                </div>
                                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                                    <div className={`h-full ${loc.color}`} style={{ width: `${loc.value}%` }} />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
