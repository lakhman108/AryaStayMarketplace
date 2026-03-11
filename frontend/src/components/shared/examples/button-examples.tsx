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
            {/* Primary Buttons Section */}
            <section id="button">
                <h2 className="text-xl font-semibold mb-4">Buttons</h2>
                <div className="flex gap-4">
                    <button className="bg-brand-primary text-white px-5 py-2 rounded-lg font-medium hover:bg-brand-primary/90 transition-colors">
                        Primary
                    </button>
                    <button className="border border-gray-300 px-5 py-2 rounded-lg hover:border-gray-400 transition-colors">
                        Secondary
                    </button>
                    <button className="bg-gray-100 px-5 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                        Ghost
                    </button>
                </div>
            </section>

            <ExampleSection title="Standard Variants">
                <div className="flex flex-wrap gap-4">
                    <Button variant="default" className="rounded-lg">Default</Button>
                    <Button variant="secondary" className="rounded-lg">Secondary</Button>
                    <Button variant="destructive" className="rounded-lg">Destructive</Button>
                    <Button variant="outline" className="rounded-lg border-gray-300">Outline</Button>
                    <Button variant="ghost" className="rounded-lg">Ghost</Button>
                    <Button variant="link">Link</Button>
                </div>
            </ExampleSection>

            <ExampleSection title="Sizing Hierarchy">
                <div className="flex flex-wrap items-center gap-4">
                    <Button size="xs" variant="outline" className="rounded-lg border-gray-300">Label XS</Button>
                    <Button size="sm" className="rounded-lg">Standard Small</Button>
                    <Button size="default" className="rounded-lg shadow-sm">Default Elevated</Button>
                    <Button size="lg" className="h-12 px-8 text-base rounded-lg">Premium Large</Button>
                </div>
            </ExampleSection>

            <ExampleSection title="Interactions & Icons">
                <div className="flex flex-wrap gap-4 items-center">
                    <Button className="rounded-lg px-6">
                        <Mail className="mr-2 h-4 w-4" /> Connect with Email
                    </Button>
                    <Button variant="outline" className="rounded-lg border-gray-300">
                        <Plus className="mr-2 h-4 w-4" /> New Booking
                    </Button>
                    <Button variant="secondary" className="group rounded-lg">
                        Explore Portfolio
                        <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                    <div className="flex gap-2">
                        <Button size="icon" variant="outline" className="rounded-lg border-gray-300">
                            <Send className="h-4 w-4" />
                        </Button>
                        <Button size="icon" className="rounded-lg bg-brand-secondary hover:bg-brand-secondary/90 shadow-lg shadow-brand-secondary/20">
                            <Download className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Toggle Features">
                <div className="flex flex-wrap gap-6 items-center">
                    <div className="flex flex-col gap-2">
                        <Label className="text-xs text-muted-foreground uppercase font-bold tracking-widest">System Power</Label>
                        <Button
                            variant={isPowerOn ? "default" : "outline"}
                            className={`w-32 transition-all duration-300 rounded-lg ${isPowerOn ? 'bg-emerald-600 hover:bg-emerald-700 border-emerald-600' : 'border-gray-300'}`}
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
                            className={`rounded-lg transition-all ${isMuted ? 'bg-destructive/10 text-destructive' : 'bg-brand-primary text-white'}`}
                            onClick={() => setIsMuted(!isMuted)}
                        >
                            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                        </Button>
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Global Alerts</Label>
                        <Button
                            variant="ghost"
                            className={`gap-2 border rounded-lg ${notifications ? 'border-brand-secondary text-brand-secondary bg-brand-secondary/5' : 'border-brand-cream text-muted-foreground'}`}
                            onClick={() => setNotifications(!notifications)}
                        >
                            {notifications ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
                            {notifications ? 'Alerts On' : 'Alerts Muted'}
                        </Button>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Visual Feedback">
                <div className="flex flex-wrap gap-4">
                    <Button disabled className="opacity-50 cursor-not-allowed rounded-lg">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Validating...
                    </Button>
                    <Button variant="secondary" disabled className="bg-brand-cream/20 border border-brand-cream text-brand-primary/40 rounded-lg">
                        Profile Locked
                    </Button>
                </div>
            </ExampleSection>

            <ExampleSection title="Luxury Layouts">
                <div className="flex flex-wrap gap-8">
                    <div className="flex flex-col gap-4 p-6 border border-gray-200 rounded-xl bg-white shadow-sm max-w-xs">
                        <p className="text-sm font-medium text-muted-foreground italic">&quot;One click away from paradise.&quot;</p>
                        <Button className="w-full justify-between h-12 px-6 rounded-lg bg-brand-primary hover:bg-brand-primary/95 shadow-lg shadow-brand-primary/10">
                            Instant Reserve <ChevronRight className="h-4 w-4 opacity-50" />
                        </Button>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="outline" className="border-brand-secondary text-brand-secondary hover:bg-brand-secondary/5 rounded-lg px-8 border-2">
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
