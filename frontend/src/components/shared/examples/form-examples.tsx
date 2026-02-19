'use client';

import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ExampleSection } from '../example-section';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Calendar, User } from 'lucide-react';

type FormValues = {
    username: string;
    email: string;
};

export function FormExamples() {
    const defaultForm = useForm<FormValues>({
        defaultValues: {
            username: '',
            email: '',
        },
    });

    const bookingForm = useForm({
        defaultValues: {
            fullName: '',
            checkIn: '',
            guests: '1',
        }
    });

    const onSubmit = (data: Record<string, unknown>) => {
        alert(JSON.stringify(data, null, 2));
    };

    return (
        <div className="space-y-16">
            <ExampleSection title="Booking Example">
                <Card className="max-w-xl mx-auto border-brand-cream bg-white">
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold flex items-center gap-2">
                            Book Your Stay
                        </CardTitle>
                        <CardDescription>Experience luxury at your fingertips.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...bookingForm}>
                            <form onSubmit={bookingForm.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={bookingForm.control}
                                    name="fullName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Full Name</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                    <Input className="pl-10" placeholder="John Doe" {...field} />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField
                                        control={bookingForm.control}
                                        name="checkIn"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Check-in Date</FormLabel>
                                                <FormControl>
                                                    <div className="relative">
                                                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                        <Input type="date" className="pl-10" {...field} />
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={bookingForm.control}
                                        name="guests"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Guests</FormLabel>
                                                <FormControl>
                                                    <Input type="number" min="1" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <Button type="submit" className="w-full bg-brand-secondary hover:bg-brand-secondary/90">
                                    Request to Book
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </ExampleSection>

            <ExampleSection title="Contact Support">
                <Card className="max-w-xl mx-auto">
                    <CardContent className="pt-6">
                        <form className="space-y-4">
                            <div className="space-y-2">
                                <Label>Subject</Label>
                                <Input placeholder="How can we help?" />
                            </div>
                            <div className="space-y-2">
                                <Label>Message</Label>
                                <textarea
                                    className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Tell us more about your inquiry..."
                                />
                            </div>
                            <Button className="w-full">
                                <Send className="mr-2 h-4 w-4" /> Send Message
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </ExampleSection>

            <ExampleSection title="Original Validation Form">
                <Form {...defaultForm}>
                    <form onSubmit={defaultForm.handleSubmit(onSubmit)} className="space-y-6 max-w-md">
                        <FormField
                            control={defaultForm.control}
                            name="username"
                            rules={{ required: 'Username is required' }}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Username</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter username" {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        This is your public display name.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={defaultForm.control}
                            name="email"
                            rules={{
                                required: 'Email is required',
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: 'Invalid email address',
                                },
                            }}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input type="email" placeholder="email@example.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit">Submit</Button>
                    </form>
                </Form>
            </ExampleSection>
        </div>
    );
}

// Re-importing Send locally for one simple button
const Send = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
    </svg>
)
