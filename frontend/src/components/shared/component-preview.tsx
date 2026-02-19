'use client';

import { ButtonExamples } from './examples/button-examples';
import { InputExamples } from './examples/input-examples';
import { CardExamples } from './examples/card-examples';
import { DialogExamples } from './examples/dialog-examples';
import { BadgeExamples } from './examples/badge-examples';
import { AvatarExamples } from './examples/avatar-examples';
import { AlertExamples } from './examples/alert-examples';
import { TabsExamples } from './examples/tabs-examples';
import { TableExamples } from './examples/table-examples';
import { DropdownMenuExamples } from './examples/dropdown-menu-examples';
import { SheetExamples } from './examples/sheet-examples';
import { LabelExamples } from './examples/label-examples';
import { FormExamples } from './examples/form-examples';
import componentsData from '@/data/components-data.json';

type ComponentPreviewProps = {
    componentId: string;
};

export function ComponentPreview({ componentId }: ComponentPreviewProps) {
    const component = componentsData.components.find((c) => c.id === componentId);

    if (!component) {
        return <div>Component not found</div>;
    }

    const renderExample = () => {
        switch (componentId) {
            case 'button':
                return <ButtonExamples />;
            case 'input':
                return <InputExamples />;
            case 'card':
                return <CardExamples />;
            case 'dialog':
                return <DialogExamples />;
            case 'badge':
                return <BadgeExamples />;
            case 'avatar':
                return <AvatarExamples />;
            case 'alert':
                return <AlertExamples />;
            case 'tabs':
                return <TabsExamples />;
            case 'table':
                return <TableExamples />;
            case 'dropdown-menu':
                return <DropdownMenuExamples />;
            case 'sheet':
                return <SheetExamples />;
            case 'label':
                return <LabelExamples />;
            case 'form':
                return <FormExamples />;
            default:
                return <div>No examples available</div>;
        }
    };

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">{component.name}</h1>
                <p className="text-muted-foreground">{component.description}</p>
            </div>

            <div className="space-y-8">{renderExample()}</div>
        </div>
    );
}
