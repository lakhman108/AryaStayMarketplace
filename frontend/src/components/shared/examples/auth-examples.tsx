'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Github,
    Mail,
    Lock,
    User,
    ArrowRight,
    Chrome,
    Facebook
} from 'lucide-react';
import { ExampleSection } from '../example-section';

import Image from 'next/image';

export function SignInExamples() {
    return (
        <ExampleSection title="Sign In Interface" description="Standard authentication pattern for registered users">
            <div className="flex justify-center p-4">
                <Card className="w-full max-w-md border-border/40 shadow-xl">
                    <CardHeader className="space-y-1 text-center">
                        <div className="flex justify-center mb-6">
                            <Image
                                src="/logo-brown.svg"
                                alt="Arya Stay logo"
                                width={160}
                                height={50}
                                className="h-10 w-auto"
                            />
                        </div>
                        <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
                        <CardDescription>
                            Enter your credentials to access your account
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        <div className="grid grid-cols-2 gap-4">
                            <Button variant="outline" className="gap-2">
                                <Chrome className="h-4 w-4" /> Google
                            </Button>
                            <Button variant="outline" className="gap-2">
                                <Github className="h-4 w-4" /> Github
                            </Button>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-card px-2 text-muted-foreground">Or continue with email</span>
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input id="email" type="email" placeholder="m@example.com" className="pl-10" />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password">Password</Label>
                                <Button variant="link" className="px-0 font-normal h-auto text-xs">Forgot password?</Button>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input id="password" type="password" className="pl-10" />
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="remember" className="size-4 rounded border-gray-300 text-primary focus:ring-primary" />
                            <label htmlFor="remember" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                Remember me
                            </label>
                        </div>
                        <Button className="w-full mt-2 gap-2 h-11 text-base">
                            Sign In <ArrowRight className="h-4 w-4" />
                        </Button>
                    </CardContent>
                    <CardFooter className="flex flex-wrap items-center justify-center gap-1 text-sm text-muted-foreground pb-8">
                        Don&apos;t have an account?
                        <Button variant="link" className="px-0 font-bold h-auto">Create an account</Button>
                    </CardFooter>
                </Card>
            </div>
        </ExampleSection>
    );
}

export function RegistrationExamples() {
    return (
        <ExampleSection title="Account Registration" description="User onboarding workflow for new hosts and guests">
            <div className="flex justify-center p-4">
                <Card className="w-full max-w-md border-border/40 shadow-xl">
                    <CardHeader className="space-y-1 text-center">
                        <CardTitle className="text-2xl font-bold">Create Account</CardTitle>
                        <CardDescription>
                            Join Arya Stay to start booking or hosting
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="first-name">First Name</Label>
                                <Input id="first-name" placeholder="John" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="last-name">Last Name</Label>
                                <Input id="last-name" placeholder="Doe" />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="reg-email">Email</Label>
                            <Input id="reg-email" type="email" placeholder="john@example.com" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="reg-password">Password</Label>
                            <Input id="reg-password" type="password" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="confirm-password">Confirm Password</Label>
                            <Input id="confirm-password" type="password" />
                        </div>
                        <div className="flex items-start space-x-2 mt-2">
                            <input type="checkbox" id="terms" className="mt-1 size-4 rounded border-gray-300 text-primary focus:ring-primary" />
                            <label htmlFor="terms" className="text-xs text-muted-foreground leading-relaxed">
                                By creating an account, you agree to our
                                <Button variant="link" className="h-auto p-0 px-1 text-xs">Terms of Service</Button>
                                and <Button variant="link" className="h-auto p-0 px-1 text-xs">Privacy Policy</Button>.
                            </label>
                        </div>
                        <Button className="w-full mt-4 h-11 text-base">
                            Get Started
                        </Button>
                    </CardContent>
                    <CardFooter className="flex flex-wrap items-center justify-center gap-1 text-sm text-muted-foreground pb-8">
                        Already have an account?
                        <Button variant="link" className="px-0 font-bold h-auto">Sign In</Button>
                    </CardFooter>
                </Card>
            </div>
        </ExampleSection>
    );
}
