'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import * as Icons from 'lucide-react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import componentsData from '@/data/components-data.json';
import { cn } from '@/lib/utils';

type ComponentSidebarProps = {
    selectedComponent: string;
    onSelectComponent: (id: string) => void;
    isCollapsed?: boolean;
    onToggleCollapse?: () => void;
};

interface SidebarItem {
    id: string;
    name: string;
    description: string;
    category: string;
    icon?: string;
}

interface ComponentsDataSchema {
    components: SidebarItem[];
    documentation: SidebarItem[];
}

const typedComponentsData = componentsData as ComponentsDataSchema;

export function ComponentSidebar({
    selectedComponent,
    onSelectComponent,
    isCollapsed = false,
    onToggleCollapse,
}: ComponentSidebarProps) {
    const componentCategories = Array.from(
        new Set(typedComponentsData.components.map((c: SidebarItem) => c.category))
    );

    const getIcon = (iconName: string) => {
        const Icon = (Icons as unknown as Record<string, React.ElementType>)[iconName];
        return Icon ? <Icon className="size-4 shrink-0" /> : <Icons.Square className="size-4 shrink-0" />;
    };

    return (
        <div className={cn(
            "h-full flex flex-col bg-brand-cream border-r transition-all duration-300 relative",
            isCollapsed ? "w-16" : "w-64"
        )}>
            {/* Toggle Button */}
            {onToggleCollapse && (
                <Button
                    variant="outline"
                    size="icon"
                    onClick={onToggleCollapse}
                    className="absolute -right-3 top-20 z-50 size-6 rounded-full bg-white shadow-md border hidden lg:flex items-center justify-center"
                >
                    {isCollapsed ? <ChevronRight className="size-3" /> : <ChevronLeft className="size-3" />}
                </Button>
            )}

            {/* Logo area */}
            <div className="p-6 border-b shrink-0 h-[170px] flex flex-col items-center justify-center gap-4">
                <Button variant="ghost" size="sm" asChild className={cn(
                    "flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all w-full justify-center h-8",
                    isCollapsed && "size-10 px-0"
                )}>
                    <Link href="/">
                        <ArrowLeft className="h-4 w-4 shrink-0" />
                        {!isCollapsed && <span className="truncate text-[10px] font-extrabold uppercase tracking-[0.2em]">BACK TO HOME</span>}
                    </Link>
                </Button>

                {!isCollapsed && (
                    <div className="flex items-center justify-center w-full">
                        <Image
                            src="/logo-brown.svg"
                            alt="Arya Stay logo"
                            width={140}
                            height={70}
                            priority
                            className="h-14 w-auto object-contain"
                        />
                    </div>
                )}
                {isCollapsed && (
                    <div className="flex items-center justify-center">
                        <Image
                            src="/favicon.svg"
                            alt="Arya Stay icon"
                            width={32}
                            height={32}
                            className="size-8"
                        />
                    </div>
                )}
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar p-2">
                {componentCategories.map((category) => (
                    <div key={category} className="mb-6">
                        {!isCollapsed && (
                            <div className="flex items-center gap-2 mb-3 px-3">
                                <span className="h-[1px] flex-1 bg-border/50" />
                                <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] whitespace-nowrap">
                                    {category}
                                </h4>
                                <span className="h-[1px] flex-1 bg-border/50" />
                            </div>
                        )}
                        <div className="space-y-1">
                            {typedComponentsData.components
                                .filter((c) => c.category === category)
                                .map((component) => (
                                    <Button
                                        key={component.id}
                                        variant="ghost"
                                        className={cn(
                                            'w-full transition-all',
                                            isCollapsed ? 'justify-center px-0' : 'justify-start px-3',
                                            selectedComponent === component.id
                                                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                                                : 'hover:bg-accent text-muted-foreground hover:text-foreground'
                                        )}
                                        onClick={() => onSelectComponent(component.id)}
                                    >
                                        <div className={cn(
                                            "flex items-center gap-3",
                                            isCollapsed && "justify-center"
                                        )}>
                                            {getIcon(component.icon || 'Square')}
                                            {!isCollapsed && <span className="truncate">{component.name}</span>}
                                        </div>
                                    </Button>
                                ))}
                        </div>
                    </div>
                ))}

                {/* Documentation Section */}
                <div className="pt-4 border-t">
                    {!isCollapsed && (
                        <div className="flex items-center gap-2 mb-3 px-3">
                            <span className="h-[1px] flex-1 bg-border/50" />
                            <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] whitespace-nowrap">
                                Documentation
                            </h4>
                            <span className="h-[1px] flex-1 bg-border/50" />
                        </div>
                    )}
                    <div className="space-y-1">
                        {typedComponentsData.documentation.map((doc) => (
                            <Button
                                key={doc.id}
                                variant="ghost"
                                className={cn(
                                    'w-full transition-all',
                                    isCollapsed ? 'justify-center px-0' : 'justify-start px-3',
                                    selectedComponent === doc.id
                                        ? 'bg-secondary text-secondary-foreground'
                                        : 'hover:bg-accent text-muted-foreground hover:text-foreground'
                                )}
                                onClick={() => onSelectComponent(doc.id)}
                            >
                                <div className={cn(
                                    "flex items-center gap-3",
                                    isCollapsed && "justify-center"
                                )}>
                                    {getIcon(doc.icon || 'FileText')}
                                    {!isCollapsed && <span className="truncate">{doc.name}</span>}
                                </div>
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
