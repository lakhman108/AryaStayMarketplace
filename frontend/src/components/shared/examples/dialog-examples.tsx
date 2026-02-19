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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function DialogExamples() {
    return (
        <div className="space-y-12">
            <ExampleSection title="Basic Dialog">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button>Open Basic Dialog</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Welcome to Arya Stay</DialogTitle>
                            <DialogDescription>
                                Discover luxury vouchers and exclusive property access.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="py-4">
                            <p className="text-sm text-muted-foreground">This is a standard informational dialog for users.</p>
                        </div>
                        <DialogFooter>
                            <Button variant="outline">Dismiss</Button>
                            <Button>Explore</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </ExampleSection>

            <ExampleSection title="Form in Dialog">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="secondary">Inquire About Propety</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Quick Inquiry</DialogTitle>
                            <DialogDescription>
                                Fill in your details and our concierge will contact you shortly.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="name" className="text-right">Name</Label>
                                <Input id="name" defaultValue="John Doe" className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="phone" className="text-right">Phone</Label>
                                <Input id="phone" className="col-span-3" placeholder="+1..." />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit">Submit Inquiry</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </ExampleSection>

            <ExampleSection title="Scrollable Content">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="outline">Read Terms of Service</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                        <DialogHeader>
                            <DialogTitle>Terms and Conditions</DialogTitle>
                            <DialogDescription>
                                Please review our property management and guest guidelines.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="max-h-[300px] overflow-y-auto pr-4 text-sm text-muted-foreground space-y-4">
                            <p className="font-bold text-brand-primary">1. Booking Polices</p>
                            <p>All bookings at Arya Stay are subject to availability and confirmation. A deposit may be required to secure your reservation. Cancellations must be made within the specified timeframe to receive a refund.</p>
                            <p className="font-bold text-brand-primary">2. Guest Responsibilities</p>
                            <p>Guests are expected to treat the properties with respect and follow all house rules provided at check-in. Any damages incurred during the stay will be the responsibility of the guest.</p>
                            <p className="font-bold text-brand-primary">3. Property Management</p>
                            <p>Our properties are maintained to the highest standards. We reserve the right to perform emergency maintenance if required during your stay, ensuring minimal disruption.</p>
                            <p className="font-bold text-brand-primary">4. Privacy and Data</p>
                            <p>We value your privacy. Your personal information will only be used to facilitate your stay and improve our services, in accordance with our Privacy Policy.</p>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                        </div>
                        <DialogFooter>
                            <Button>I Accept</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </ExampleSection>
        </div>
    );
}
