'use client';

import React from 'react';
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
import { GsapExamples } from './examples/gsap-examples';
import { ChartExamples } from './examples/chart-examples';
import { DashboardExamples } from './examples/dashboard-examples';
import { SignInExamples, RegistrationExamples } from './examples/auth-examples';
import { SeoManagementDoc } from './docs/seo-management-doc';
import { ArchitectureDoc } from './docs/architecture-doc';
import { EnvironmentSetupDoc } from './docs/environment-setup-doc';
import { ApiIntegrationDoc } from './docs/api-integration-doc';
import { ErrorHandlingDoc } from './docs/error-handling-doc';
import { PerformanceDoc } from './docs/performance-doc';
import { IconsDoc } from './docs/icons-doc';
import { PaginationExamples } from './examples/pagination-examples';
import { ProgressExamples } from './examples/progress-examples';
import { RatingExamples } from './examples/rating-examples';
import { CheckboxExamples } from './examples/checkbox-examples';
import { RadioExamples } from './examples/radio-examples';
import { SelectExamples } from './examples/select-examples';
import { BrandGuidelinesDoc } from './docs/brand-guidelines-doc';
import componentsData from '@/data/components-data.json';
import { Badge } from '@/components/ui/badge';

type ComponentPreviewProps = {
    componentId: string;
};

export function ComponentPreview({ componentId }: ComponentPreviewProps) {
    const component = componentsData.components.find((c) => c.id === componentId);
    const documentation = componentsData.documentation.find((d) => d.id === componentId);

    const item = component || documentation;

    if (!item) {
        return <div className="p-8 text-center text-muted-foreground">Item not found</div>;
    }

    const renderContent = () => {
        switch (componentId) {
            case 'dashboard': return <DashboardExamples />;
            case 'signin': return <SignInExamples />;
            case 'register': return <RegistrationExamples />;
            case 'charts': return <ChartExamples />;
            case 'button': return <ButtonExamples />;
            case 'input': return <InputExamples />;
            case 'card': return <CardExamples />;
            case 'dialog': return <DialogExamples />;
            case 'badge': return <BadgeExamples />;
            case 'avatar': return <AvatarExamples />;
            case 'alert': return <AlertExamples />;
            case 'tabs': return <TabsExamples />;
            case 'table': return <TableExamples />;
            case 'pagination': return <PaginationExamples />;
            case 'progress': return <ProgressExamples />;
            case 'rating': return <RatingExamples />;
            case 'checkbox': return <CheckboxExamples />;
            case 'radio': return <RadioExamples />;
            case 'select': return <SelectExamples />;
            case 'dropdown-menu': return <DropdownMenuExamples />;
            case 'sheet': return <SheetExamples />;
            case 'label': return <LabelExamples />;
            case 'form': return <FormExamples />;
            case 'animations': return <GsapExamples />;
            case 'brand-guidelines': return <BrandGuidelinesDoc />;
            case 'icons': return <IconsDoc />;
            case 'seo-management': return <SeoManagementDoc />;
            case 'architecture': return <ArchitectureDoc />;
            case 'environment-setup': return <EnvironmentSetupDoc />;
            case 'api-integration': return <ApiIntegrationDoc />;
            case 'error-handling': return <ErrorHandlingDoc />;
            case 'performance': return <PerformanceDoc />;
            default: return <div>No content available</div>;
        }
    };

    return (
        <div className="relative w-full">
            <div className="absolute top-0 right-0 hidden md:flex z-10">
                <Badge variant="outline" className="gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-muted/30 backdrop-blur-sm">
                    <CheckCircleIcon className="size-3 text-emerald-500" />
                    Responsive
                </Badge>
            </div>
            <div className="w-full">{renderContent()}</div>
        </div>
    );
}

function CheckCircleIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    )
}
