import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ExampleSection } from '../example-section';
import { InfoIcon, AlertTriangleIcon, CheckCircleIcon } from 'lucide-react';

export function AlertExamples() {
    return (
        <>
            <ExampleSection title="Default Alert">
                <Alert>
                    <InfoIcon />
                    <AlertTitle>Information</AlertTitle>
                    <AlertDescription>
                        This is an informational alert message.
                    </AlertDescription>
                </Alert>
            </ExampleSection>

            <ExampleSection title="Destructive Alert">
                <Alert variant="destructive">
                    <AlertTriangleIcon />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>
                        Something went wrong. Please try again.
                    </AlertDescription>
                </Alert>
            </ExampleSection>

            <ExampleSection title="Success Alert">
                <Alert>
                    <CheckCircleIcon />
                    <AlertTitle>Success</AlertTitle>
                    <AlertDescription>
                        Your changes have been saved successfully.
                    </AlertDescription>
                </Alert>
            </ExampleSection>
        </>
    );
}
