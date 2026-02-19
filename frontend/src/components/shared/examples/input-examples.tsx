import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ExampleSection } from '../example-section';

export function InputExamples() {
    return (
        <>
            <ExampleSection title="Basic Input">
                <div className="space-y-2 max-w-sm">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Enter your email" />
                </div>
            </ExampleSection>

            <ExampleSection title="Input Types">
                <div className="space-y-4 max-w-sm">
                    <div className="space-y-2">
                        <Label htmlFor="text">Text</Label>
                        <Input id="text" type="text" placeholder="Text input" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" placeholder="Password" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="number">Number</Label>
                        <Input id="number" type="number" placeholder="0" />
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Disabled">
                <div className="space-y-2 max-w-sm">
                    <Label htmlFor="disabled">Disabled Input</Label>
                    <Input id="disabled" disabled placeholder="Disabled" />
                </div>
            </ExampleSection>
        </>
    );
}
