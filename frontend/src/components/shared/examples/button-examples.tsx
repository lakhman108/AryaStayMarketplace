import { Button } from '@/components/ui/button';
import { ExampleSection } from '../example-section';

export function ButtonExamples() {
    return (
        <>
            <ExampleSection title="Variants">
                <div className="flex flex-wrap gap-4">
                    <Button variant="default">Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                </div>
            </ExampleSection>

            <ExampleSection title="Sizes">
                <div className="flex flex-wrap items-center gap-4">
                    <Button size="xs">Extra Small</Button>
                    <Button size="sm">Small</Button>
                    <Button size="default">Default</Button>
                    <Button size="lg">Large</Button>
                </div>
            </ExampleSection>

            <ExampleSection title="Disabled">
                <div className="flex flex-wrap gap-4">
                    <Button disabled>Disabled Button</Button>
                    <Button variant="outline" disabled>
                        Disabled Outline
                    </Button>
                </div>
            </ExampleSection>
        </>
    );
}
