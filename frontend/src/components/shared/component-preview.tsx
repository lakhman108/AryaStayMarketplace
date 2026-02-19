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
import { SeoManagementDoc } from './docs/seo-management-doc';
import { ArchitectureDoc } from './docs/architecture-doc';
import { EnvironmentSetupDoc } from './docs/environment-setup-doc';
import { ApiIntegrationDoc } from './docs/api-integration-doc';
import { ErrorHandlingDoc } from './docs/error-handling-doc';
import { PerformanceDoc } from './docs/performance-doc';
import { IconsDoc } from './docs/icons-doc';
import { BrandGuidelinesDoc } from './docs/brand-guidelines-doc';
import componentsData from '@/data/components-data.json';

type ComponentPreviewProps = {
    componentId: string;
};

export function ComponentPreview({ componentId }: ComponentPreviewProps) {
    const component = componentsData.components.find((c) => c.id === componentId);
    const documentation = componentsData.documentation.find((d) => d.id === componentId);

    const item = component || documentation;

    if (!item) {
        return <div>Item not found</div>;
    }

    const renderContent = () => {
        // Component examples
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
            // Documentation pages
            case 'brand-guidelines':
                return <BrandGuidelinesDoc />;
            case 'icons':
                return <IconsDoc />;
            case 'seo-management':
                return <SeoManagementDoc />;
            case 'architecture':
                return <ArchitectureDoc />;
            case 'environment-setup':
                return <EnvironmentSetupDoc />;
            case 'api-integration':
                return <ApiIntegrationDoc />;
            case 'error-handling':
                return <ErrorHandlingDoc />;
            case 'performance':
                return <PerformanceDoc />;
            default:
                return <div>No content available</div>;
        }
    };

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">{item.name}</h1>
                <p className="text-muted-foreground">{item.description}</p>
            </div>

            <div className="space-y-8">{renderContent()}</div>
        </div>
    );
}
