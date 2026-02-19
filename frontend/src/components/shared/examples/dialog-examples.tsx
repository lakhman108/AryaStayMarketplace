import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ExampleSection } from '../example-section';

export function DialogExamples() {
    return (
        <>
            <ExampleSection title="Basic Dialog">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button>Open Dialog</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Dialog Title</DialogTitle>
                            <DialogDescription>
                                This is a dialog description explaining what this dialog is about.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="py-4">
                            <p>Dialog content goes here.</p>
                        </div>
                        <DialogFooter>
                            <Button variant="outline">Cancel</Button>
                            <Button>Confirm</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </ExampleSection>
        </>
    );
}
