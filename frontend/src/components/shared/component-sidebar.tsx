'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import componentsData from '@/data/components-data.json';
import { cn } from '@/lib/utils';
import { ArrowLeft, BookOpenIcon, ComponentIcon } from 'lucide-react';

type ComponentSidebarProps = {
    selectedComponent: string;
    onSelectComponent: (id: string) => void;
};

export function ComponentSidebar({
    selectedComponent,
    onSelectComponent,
}: ComponentSidebarProps) {
    const componentCategories = Array.from(
        new Set(componentsData.components.map((c) => c.category))
    );

    const documentationCategories = Array.from(
        new Set(componentsData.documentation.map((d) => d.category))
    );

    return (
        <div className="h-full overflow-auto flex flex-col">
            <div className="p-4 border-b space-y-4">
                <Link href="/" passHref>
                    <Button variant="ghost" size="sm" className="-ml-2 flex items-center gap-2 text-muted-foreground hover:text-brand-primary transition-colors">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Home
                    </Button>
                </Link>
                <div>
                    <h2 className="text-lg font-semibold">Component Library</h2>
                    <p className="text-sm text-muted-foreground">
                        Browse components and documentation
                    </p>
                </div>
            </div>

            <div className="p-2 flex-1">
                {/* UI Components Section */}
                <div className="mb-6">
                    <div className="flex items-center gap-2 px-2 py-2 mb-2">
                        <ComponentIcon className="size-4" />
                        <h3 className="text-sm font-semibold">UI Components</h3>
                    </div>
                    {componentCategories.map((category) => (
                        <div key={category} className="mb-4">
                            <h4 className="px-2 py-1 text-xs font-medium text-muted-foreground uppercase">
                                {category}
                            </h4>
                            <div className="space-y-1">
                                {componentsData.components
                                    .filter((c) => c.category === category)
                                    .map((component) => (
                                        <Button
                                            key={component.id}
                                            variant="ghost"
                                            className={cn(
                                                'w-full justify-start',
                                                selectedComponent === component.id &&
                                                    'bg-accent text-accent-foreground'
                                            )}
                                            onClick={() => onSelectComponent(component.id)}
                                        >
                                            {component.name}
                                        </Button>
                                    ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Documentation Section */}
                <div className="mb-4 border-t pt-4">
                    <div className="flex items-center gap-2 px-2 py-2 mb-2">
                        <BookOpenIcon className="size-4" />
                        <h3 className="text-sm font-semibold">Project Documentation</h3>
                    </div>
                    {documentationCategories.map((category) => (
                        <div key={category} className="mb-4">
                            <div className="space-y-1">
                                {componentsData.documentation
                                    .filter((d) => d.category === category)
                                    .map((doc) => (
                                        <Button
                                            key={doc.id}
                                            variant="ghost"
                                            className={cn(
                                                'w-full justify-start text-sm',
                                                selectedComponent === doc.id &&
                                                    'bg-accent text-accent-foreground'
                                            )}
                                            onClick={() => onSelectComponent(doc.id)}
                                        >
                                            {doc.name}
                                        </Button>
                                    ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
