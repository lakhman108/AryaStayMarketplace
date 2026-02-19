import { Badge } from '@/components/ui/badge';
import { ExampleSection } from '../example-section';

export function BadgeExamples() {
    return (
        <>
            <ExampleSection title="Variants">
                <div className="flex flex-wrap gap-4">
                    <Badge variant="default">Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="ghost">Ghost</Badge>
                </div>
            </ExampleSection>

            <ExampleSection title="Usage Examples">
                <div className="flex flex-wrap gap-4">
                    <Badge>New</Badge>
                    <Badge variant="secondary">In Progress</Badge>
                    <Badge variant="outline">Completed</Badge>
                    <Badge variant="destructive">Urgent</Badge>
                </div>
            </ExampleSection>
        </>
    );
}
