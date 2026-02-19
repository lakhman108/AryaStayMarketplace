'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ExampleSection } from '../example-section';
import { Mail, Loader2, Plus, ChevronRight, Send, Download, Power, Bell, BellOff, Volume2, VolumeX } from 'lucide-react';

export function ButtonExamples() {
    const [isPowerOn, setIsPowerOn] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [notifications, setNotifications] = useState(true);

    return (
        <div className="space-y-12">
            <ExampleSection title="Toggle Features">
                <div className="flex flex-wrap gap-6 items-center">
                    <div className="flex flex-col gap-2">
                        <Label className="text-xs text-muted-foreground uppercase font-bold tracking-widest">System Power</Label>
                        <Button
                            variant={isPowerOn ? "default" : "outline"}
                            className={`w-32 transition-all duration-300 ${isPowerOn ? 'bg-emerald-600 hover:bg-emerald-700 border-emerald-600' : ''}`}
                            onClick={() => setIsPowerOn(!isPowerOn)}
                        >
                            <Power className="mr-2 h-4 w-4" />
                            {isPowerOn ? 'Online' : 'Offline'}
                        </Button>
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Audio Control</Label>
                        <Button
                            variant="secondary"
                            size="icon"
                            className={`rounded-full transition-all ${isMuted ? 'bg-destructive/10 text-destructive' : 'bg-brand-primary text-white'}`}
                            onClick={() => setIsMuted(!isMuted)}
                        >
                            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                        </Button>
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Global Alerts</Label>
                        <Button
                            variant="ghost"
                            className={`gap-2 border ${notifications ? 'border-brand-secondary text-brand-secondary bg-brand-secondary/5' : 'border-brand-cream text-muted-foreground'}`}
                            onClick={() => setNotifications(!notifications)}
                        >
                            {notifications ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
                            {notifications ? 'Alerts On' : 'Alerts Muted'}
                        </Button>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Standard Variants">
                <div className="flex flex-wrap gap-4">
                    <Button variant="default">Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                </div>
            </ExampleSection>

            <ExampleSection title="Sizing Hierarchy">
                <div className="flex flex-wrap items-center gap-4">
                    <Button size="xs" variant="outline">Label XS</Button>
                    <Button size="sm">Standard Small</Button>
                    <Button size="default" className="shadow-sm">Default Elevated</Button>
                    <Button size="lg" className="h-14 px-8 text-base">Premium Large</Button>
                </div>
            </ExampleSection>

            <ExampleSection title="Interactions & Icons">
                <div className="flex flex-wrap gap-4 items-center">
                    <Button className="rounded-full px-6">
                        <Mail className="mr-2 h-4 w-4" /> Connect with Email
                    </Button>
                    <Button variant="outline" className="border-2 border-brand-cream/50">
                        <Plus className="mr-2 h-4 w-4" /> New Booking
                    </Button>
                    <Button variant="secondary" className="group">
                        Explore Portfolio
                        <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                    <div className="flex gap-2">
                        <Button size="icon" variant="outline" className="rounded-xl">
                            <Send className="h-4 w-4" />
                        </Button>
                        <Button size="icon" className="rounded-full bg-brand-secondary hover:bg-brand-secondary/90 shadow-lg shadow-brand-secondary/20">
                            <Download className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Visual Feedback">
                <div className="flex flex-wrap gap-4">
                    <Button disabled className="opacity-50 cursor-not-allowed">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Validating...
                    </Button>
                    <Button variant="secondary" disabled className="bg-brand-cream/20 border border-brand-cream text-brand-primary/40">
                        Profile Locked
                    </Button>
                </div>
            </ExampleSection>

            <ExampleSection title="Luxury Layouts">
                <div className="flex flex-wrap gap-8">
                    <div className="flex flex-col gap-4 p-6 border rounded-3xl bg-white shadow-sm max-w-xs">
                        <p className="text-sm font-medium text-muted-foreground italic">&quot;One click away from paradise.&quot;</p>
                        <Button className="w-full justify-between h-12 px-6 rounded-2xl bg-brand-primary hover:bg-brand-primary/95 shadow-xl shadow-brand-primary/10">
                            Instant Reserve <ChevronRight className="h-4 w-4 opacity-50" />
                        </Button>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="outline" className="border-brand-secondary text-brand-secondary hover:bg-brand-secondary/5 rounded-full px-8 border-2">
                            Curated Collection
                        </Button>
                        <Button variant="ghost" className="text-brand-primary/60 hover:text-brand-primary hover:bg-transparent underline decoration-brand-secondary/30 underline-offset-4">
                            View All Properties
                        </Button>
                    </div>
                </div>
            </ExampleSection>
        </div>
    );
}

function Label({ children, className }: { children: React.ReactNode, className?: string }) {
    return <span className={className}>{children}</span>
}
