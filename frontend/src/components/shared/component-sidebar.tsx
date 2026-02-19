'use client';

import { Button } from '@/components/ui/button';
import componentsData from '@/data/components-data.json';
import { cn } from '@/lib/utils';

type ComponentSidebarProps = {
    selectedComponent: string;
    onSelectComponent: (id: string) => void;
};

export function ComponentSidebar({
    selectedComponent,
    onSelectComponent,
}: ComponentSidebarProps) {
    const categories = Array.from(
        new Set(componentsData.components.map((c) => c.category))
    );

    return (
        <div className="h-full overflow-auto">
            <div className="p-4 border-b">
                <h2 className="text-lg font-semibold">UI Components</h2>
                <p className="text-sm text-muted-foreground">
                    Browse all available components
                </p>
            </div>

            <div className="p-2">
                {categories.map((category) => (
                    <div key={category} className="mb-4">
                        <h3 className="px-2 py-1 text-xs font-medium text-muted-foreground uppercase">
                            {category}
                        </h3>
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
        </div>
    );
}
