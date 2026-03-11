import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExampleSection } from '../example-section';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin, Users, Bath, Bed, Wind, Wifi } from 'lucide-react';

export function CardExamples() {
    return (
        <div className="space-y-12">
            {/* Airbnb Style Card Section */}
            <section id="card">
                <h2 className="text-xl font-semibold mb-4">Card</h2>
                <div className="bg-white rounded-xl shadow p-5 w-72">
                    <img
                        className="rounded-lg mb-3 w-full h-48 object-cover"
                        src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
                        alt="Ocean View Villa"
                    />
                    <p className="font-semibold">Ocean View Villa</p>
                    <p className="text-sm text-gray-500">₹8,500 night</p>
                </div>
            </section>

            <ExampleSection title="Property Listing Card">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    <div className="cursor-pointer">
                        <div className="rounded-xl overflow-hidden">
                            <img
                                className="w-full h-64 object-cover"
                                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
                                alt="Property"
                            />
                        </div>
                        <div className="mt-3 space-y-1">
                            <div className="flex justify-between text-sm font-semibold">
                                <span>Goa, India</span>
                                <span>★ 4.92</span>
                            </div>
                            <p className="text-sm text-gray-500">Ocean view</p>
                            <p className="text-sm text-gray-500">12–17 May</p>
                            <p className="text-sm font-semibold">₹8,500 night</p>
                        </div>
                    </div>

                    <div className="cursor-pointer">
                        <div className="rounded-xl overflow-hidden">
                            <img
                                className="w-full h-64 object-cover"
                                src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
                                alt="Property"
                            />
                        </div>
                        <div className="mt-3 space-y-1">
                            <div className="flex justify-between text-sm font-semibold">
                                <span>Manali, India</span>
                                <span>★ 4.88</span>
                            </div>
                            <p className="text-sm text-gray-500">Mountain cabin</p>
                            <p className="text-sm text-gray-500">15–20 May</p>
                            <p className="text-sm font-semibold">₹6,200 night</p>
                        </div>
                    </div>

                    <div className="cursor-pointer">
                        <div className="rounded-xl overflow-hidden">
                            <img
                                className="w-full h-64 object-cover"
                                src="https://images.unsplash.com/photo-1493809842364-78817add7ffb"
                                alt="Property"
                            />
                        </div>
                        <div className="mt-3 space-y-1">
                            <div className="flex justify-between text-sm font-semibold">
                                <span>Jaipur, India</span>
                                <span>★ 4.81</span>
                            </div>
                            <p className="text-sm text-gray-500">Heritage stay</p>
                            <p className="text-sm text-gray-500">18–22 May</p>
                            <p className="text-sm font-semibold">₹4,900 night</p>
                        </div>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Pricing & Service Cards">
                <div className="grid gap-6 md:grid-cols-2">
                    <Card className="border-brand-secondary/20 bg-brand-off-white rounded-xl">
                        <CardHeader>
                            <CardTitle>Management Services</CardTitle>
                            <CardDescription>Tailored for property owners</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="text-4xl font-bold text-brand-primary">15% <span className="text-sm font-normal text-muted-foreground text-brand-primary/60">management fee</span></div>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li className="flex items-center gap-2">✓ Full listing optimization</li>
                                <li className="flex items-center gap-2">✓ Professional photography</li>
                                <li className="flex items-center gap-2">✓ Guest communication 24/7</li>
                                <li className="flex items-center gap-2">✓ Professional cleaning & maintenance</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button variant="secondary" className="w-full rounded-lg">Get Started</Button>
                        </CardFooter>
                    </Card>

                    <Card className="bg-brand-primary text-white border-none rounded-xl">
                        <CardHeader>
                            <CardTitle className="text-white">Global Membership</CardTitle>
                            <CardDescription className="text-white/60">Unlock exclusive perks worldwide</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="text-4xl font-bold">$1,200 <span className="text-sm font-normal text-white/60">/year</span></div>
                            <ul className="space-y-2 text-sm text-white/80">
                                <li className="flex items-center gap-2">★ Early check-in & late check-out</li>
                                <li className="flex items-center gap-2">★ Personalized concierge service</li>
                                <li className="flex items-center gap-2">★ 10% discount on all stays</li>
                                <li className="flex items-center gap-2">★ Complementary airport transfers</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full bg-brand-secondary text-white hover:bg-brand-secondary/90 border-none rounded-lg">Become a Member</Button>
                        </CardFooter>
                    </Card>
                </div>
            </ExampleSection>

            <ExampleSection title="Basic Cards">
                <div className="grid gap-4 md:grid-cols-2">
                    <Card className="rounded-xl">
                        <CardHeader>
                            <CardTitle>Basic Title</CardTitle>
                            <CardDescription>Simple description for a basic card structure.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p>Standard card content with the default styles from shadcn/ui.</p>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline" className="rounded-lg border-gray-300">Learn More</Button>
                        </CardFooter>
                    </Card>
                    <Card className="rounded-xl">
                        <CardHeader>
                            <CardTitle>Content Only</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>This card focuses on the core content without a footer or complex header.</p>
                        </CardContent>
                    </Card>
                </div>
            </ExampleSection>
        </div>
    );
}
