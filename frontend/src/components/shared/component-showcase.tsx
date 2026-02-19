'use client';

import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ComponentSidebar } from './component-sidebar';
import { ComponentPreview } from './component-preview';
import componentsData from '@/data/components-data.json';
import { MenuIcon } from 'lucide-react';

export function ComponentShowcase() {
    const [selectedComponent, setSelectedComponent] = useState(
        componentsData.components[0].id
    );

    return (
        <div className="min-h-screen bg-background">
            <div className="flex h-screen">
                {/* Desktop Sidebar */}
                <aside className="hidden lg:block w-64 border-r bg-muted/30">
                    <ComponentSidebar
                        selectedComponent={selectedComponent}
                        onSelectComponent={setSelectedComponent}
                    />
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-auto">
                    <div className="sticky top-0 z-10 bg-background border-b p-4 lg:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" size="icon">
                                    <MenuIcon />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-64 p-0">
                                <ComponentSidebar
                                    selectedComponent={selectedComponent}
                                    onSelectComponent={setSelectedComponent}
                                />
                            </SheetContent>
                        </Sheet>
                    </div>

                    <div className="p-6">
                        <ComponentPreview componentId={selectedComponent} />
                    </div>
                </main>
            </div>
        </div>
    );
}
