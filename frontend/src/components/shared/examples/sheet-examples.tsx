import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ExampleSection } from '../example-section';

export function SheetExamples() {
    return (
        <>
            <ExampleSection title="Sheet Sides">
                <div className="flex flex-wrap gap-4">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline">Open Right</Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                            <SheetHeader>
                                <SheetTitle>Right Sheet</SheetTitle>
                                <SheetDescription>
                                    This sheet slides in from the right side.
                                </SheetDescription>
                            </SheetHeader>
                            <div className="py-4">
                                <p>Sheet content goes here.</p>
                            </div>
                        </SheetContent>
                    </Sheet>

                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline">Open Left</Button>
                        </SheetTrigger>
                        <SheetContent side="left">
                            <SheetHeader>
                                <SheetTitle>Left Sheet</SheetTitle>
                                <SheetDescription>
                                    This sheet slides in from the left side.
                                </SheetDescription>
                            </SheetHeader>
                        </SheetContent>
                    </Sheet>
                </div>
            </ExampleSection>
        </>
    );
}
