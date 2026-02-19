import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ExampleSection } from '../example-section';
import { Search, User } from 'lucide-react';

export function InputExamples() {
    return (
        <div className="space-y-12">
            <ExampleSection title="Basic Input">
                <div className="grid gap-8 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="example@aryastay.com" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" placeholder="••••••••" />
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="With Icons">
                <div className="grid gap-8 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label>Search Stays</Label>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input className="pl-10" placeholder="Search for villas, cities..." />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Member Login</Label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input className="pl-10" placeholder="Username" />
                        </div>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Input States">
                <div className="grid gap-8 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label className="text-destructive">Error State</Label>
                        <Input className="border-destructive focus-visible:ring-destructive" defaultValue="invalid-email" />
                        <p className="text-xs text-destructive">Please enter a valid email address.</p>
                    </div>
                    <div className="space-y-2">
                        <Label>Helper Text</Label>
                        <Input placeholder="Enter your handle" />
                        <p className="text-xs text-muted-foreground">This is how you will be identified on our platform.</p>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Different Types">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    <div className="space-y-2">
                        <Label>Date of Stay</Label>
                        <Input type="date" />
                    </div>
                    <div className="space-y-2">
                        <Label>Profile Picture</Label>
                        <Input type="file" className="cursor-pointer" />
                    </div>
                    <div className="space-y-2">
                        <Label>Budget (Number)</Label>
                        <Input type="number" placeholder="0" min="0" />
                    </div>
                </div>
            </ExampleSection>
        </div>
    );
}
