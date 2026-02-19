'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ComponentSidebar } from './component-sidebar';
import { ComponentPreview } from './component-preview';
import componentsData from '@/data/components-data.json';
import { MenuIcon } from 'lucide-react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';

gsap.registerPlugin(useGSAP);

export function ComponentShowcase() {
    const [selectedComponent, setSelectedComponent] = useState('dashboard');
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const sidebarContainerRef = useRef<HTMLDivElement>(null);
    const mainContentRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // Scroll to top when component changes
    useEffect(() => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }, [selectedComponent]);

    // Smoother GSAP Animation for Sidebar Toggle
    useGSAP(() => {
        if (!sidebarContainerRef.current) return;

        gsap.to(sidebarContainerRef.current, {
            width: isCollapsed ? '64px' : '256px',
            duration: 0.3,
            ease: 'power2.inOut'
        });
    }, { dependencies: [isCollapsed], scope: sidebarContainerRef });

    // Subtle Content Animation
    useGSAP(() => {
        if (!mainContentRef.current) return;

        gsap.fromTo(mainContentRef.current,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
        );
    }, { dependencies: [selectedComponent] });

    const handleSelect = (id: string) => {
        setSelectedComponent(id);
        setIsMobileMenuOpen(false);
    };

    return (
        <div className="min-h-screen bg-background flex overflow-hidden">
            {/* Desktop Sidebar (Animated) */}
            <aside
                ref={sidebarContainerRef}
                className="hidden lg:block h-screen relative z-30 bg-brand-cream"
                style={{ width: isCollapsed ? '64px' : '256px' }}
            >
                <ComponentSidebar
                    selectedComponent={selectedComponent}
                    onSelectComponent={handleSelect}
                    isCollapsed={isCollapsed}
                    onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
                />
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden relative bg-[#FDFDFD]">
                {/* Header for Mobile only */}
                <header className="lg:hidden border-b p-4 flex items-center justify-between bg-white z-20">
                    <div className="flex items-center gap-2">
                        <Image
                            src="/logo-brown.svg"
                            alt="Arya Stay logo"
                            width={160}
                            height={50}
                            priority
                            className="h-9 w-auto"
                        />
                    </div>
                    <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="icon">
                                <MenuIcon className="size-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="p-0 border-r w-[300px]">
                            <ComponentSidebar
                                selectedComponent={selectedComponent}
                                onSelectComponent={handleSelect}
                            />
                        </SheetContent>
                    </Sheet>
                </header>

                {/* Content Area */}
                <div ref={scrollContainerRef} className="flex-1 overflow-auto custom-scrollbar bg-background">
                    <div ref={mainContentRef} className="container max-w-5xl mx-auto py-8 px-4 md:py-12 md:px-8">
                        <div className="mb-10">
                            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                                {componentsData.components.find(c => c.id === selectedComponent)?.name ||
                                    componentsData.documentation.find(d => d.id === selectedComponent)?.name}
                            </h1>
                            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                                {componentsData.components.find(c => c.id === selectedComponent)?.description ||
                                    componentsData.documentation.find(d => d.id === selectedComponent)?.description}
                            </p>
                        </div>

                        <div className="bg-card rounded-xl border p-4 md:p-8 min-h-[500px] shadow-sm">
                            <ComponentPreview componentId={selectedComponent} />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
