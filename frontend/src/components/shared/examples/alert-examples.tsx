import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ExampleSection } from '../example-section';
import { InfoIcon, CheckCircleIcon, ShieldAlert } from 'lucide-react';

export function AlertExamples() {
    return (
        <div className="space-y-8">
            <ExampleSection title="System Status Alerts">
                <div className="space-y-4">
                    <Alert variant="success">
                        <CheckCircleIcon className="h-4 w-4" />
                        <AlertTitle>Booking Confirmed</AlertTitle>
                        <AlertDescription>
                            Your reservation for the Arya Zen Retreat has been successfully processed.
                        </AlertDescription>
                    </Alert>

                    <Alert>
                        <InfoIcon className="h-4 w-4" />
                        <AlertTitle>Profile Incomplete</AlertTitle>
                        <AlertDescription>
                            Add a profile picture to increase your chances of booking approval.
                        </AlertDescription>
                    </Alert>

                    <Alert variant="destructive">
                        <ShieldAlert className="h-4 w-4" />
                        <AlertTitle>Security Warning</AlertTitle>
                        <AlertDescription>
                            We detected a login attempt from an unrecognized device.
                        </AlertDescription>
                    </Alert>
                </div>
            </ExampleSection>
        </div>
    );
}
