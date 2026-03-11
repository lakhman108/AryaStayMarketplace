import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ExampleSection } from '../example-section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function TabsExamples() {
    return (
        <div className="space-y-12">
            {/* Airbnb Style Tabs Section */}
            <section id="tabs">
                <h2 className="text-xl font-semibold mb-4">Tabs</h2>
                <div className="flex gap-4 border-b border-gray-200">
                    <button className="pb-2 border-b-2 border-brand-primary text-brand-primary font-medium">Tab 1</button>
                    <button className="pb-2 text-gray-600 hover:text-gray-900">Tab 2</button>
                </div>
            </section>

            <ExampleSection title="Account Settings (Complex)">
                <Tabs defaultValue="profile" className="w-full max-w-3xl mx-auto">
                    <TabsList className="grid w-full grid-cols-4 bg-brand-cream/20">
                        <TabsTrigger value="profile">Profile</TabsTrigger>
                        <TabsTrigger value="security">Security</TabsTrigger>
                        <TabsTrigger value="notifications">Alerts</TabsTrigger>
                        <TabsTrigger value="billing">Billing</TabsTrigger>
                    </TabsList>
                    <TabsContent value="profile">
                        <Card>
                            <CardHeader>
                                <CardTitle>Profile Details</CardTitle>
                                <CardDescription>Manage your public information and identity.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" defaultValue="Julian Arya" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="bio">About You</Label>
                                    <Input id="bio" placeholder="Tell us about yourself..." />
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button className="bg-brand-primary">Save Profile</Button>
                            </CardFooter>
                        </Card>
                    </TabsContent>
                    <TabsContent value="security">
                        <Card>
                            <CardHeader>
                                <CardTitle>Security Settings</CardTitle>
                                <CardDescription>Secure your account with multi-factor authentication.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="current">Current Password</Label>
                                    <Input id="current" type="password" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="new">New Password</Label>
                                    <Input id="new" type="password" />
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="notifications">
                        <Card>
                            <CardHeader>
                                <CardTitle>Notification Preferences</CardTitle>
                                <CardDescription>How you&apos;ll receive updates from hosts.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between p-2 border rounded-lg">
                                    <div className="space-y-0.5">
                                        <p className="font-medium text-sm">Email Notifications</p>
                                        <p className="text-xs text-muted-foreground">Receive booking updates via email.</p>
                                    </div>
                                    <div className="h-4 w-8 rounded-full bg-brand-primary" />
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="billing">
                        <Card>
                            <CardHeader>
                                <CardTitle>Payment Methods</CardTitle>
                                <CardDescription>Manage your saved cards and vouchers.</CardDescription>
                            </CardHeader>
                            <CardContent className="h-32 flex items-center justify-center border-2 border-dashed rounded-lg bg-muted/20 italic text-muted-foreground">
                                No cards saved yet.
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </ExampleSection>

            <ExampleSection title="Visual Tabs (Underlined)">
                <Tabs defaultValue="all" className="w-full">
                    <TabsList className="bg-transparent border-b w-full justify-start rounded-none h-auto p-0 gap-8">
                        {['All Projects', 'Active', 'Completed', 'Archived'].map(t => (
                            <TabsTrigger
                                key={t}
                                value={t.toLowerCase()}
                                className="rounded-none border-b-2 border-transparent data-[state=active]:border-brand-secondary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-4 font-semibold text-muted-foreground data-[state=active]:text-brand-primary"
                            >
                                {t}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                    <TabsContent value="all" className="pt-6">
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {[1, 2, 3].map(i => (
                                <Card key={i} className="bg-brand-cream/10 border-brand-cream/50 shadow-none">
                                    <CardHeader><CardTitle className="text-sm">Sample Property {i}</CardTitle></CardHeader>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>
                </Tabs>
            </ExampleSection>
        </div>
    );
}
