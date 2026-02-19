import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { ExampleSection } from '../example-section';

export function LabelExamples() {
    return (
        <>
            <ExampleSection title="Basic Label">
                <div className="space-y-4 max-w-sm">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" placeholder="Enter your name" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="email@example.com" />
                    </div>
                </div>
            </ExampleSection>
        </>
    );
}
