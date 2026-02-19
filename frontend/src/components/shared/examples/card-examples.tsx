import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExampleSection } from '../example-section';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin, Users, Bath, Bed, Wind, Wifi } from 'lucide-react';

export function CardExamples() {
    return (
        <div className="space-y-12">
            <ExampleSection title="Property Listing Card">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    <Card className="overflow-hidden border-none shadow-lg transition-all hover:shadow-2xl group">
                        <div className="relative aspect-[4/3] overflow-hidden">
                            <div className="absolute top-3 left-3 z-10">
                                <Badge className="bg-white/90 text-brand-primary backdrop-blur-md">Premium</Badge>
                            </div>
                            <div className="absolute top-3 right-3 z-10 text-white drop-shadow-md">
                                <Star className="h-5 w-5 fill-brand-secondary text-brand-secondary" />
                            </div>
                            <div className="w-full h-full bg-brand-cream/20 flex items-center justify-center text-muted-foreground italic">
                                [Villa Image Placeholder]
                            </div>
                        </div>
                        <CardHeader className="p-5 pb-2">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1 text-xs font-semibold text-brand-secondary uppercase tracking-wider">
                                    <MapPin className="h-3 w-3" /> Ubud, Bali
                                </div>
                                <div className="text-sm font-bold text-brand-primary">$450<span className="text-xs font-normal text-muted-foreground">/night</span></div>
                            </div>
                            <CardTitle className="text-xl group-hover:text-brand-secondary transition-colors">Arya Zen Retreat</CardTitle>
                        </CardHeader>
                        <CardContent className="p-5 pt-0">
                            <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                                <span className="flex items-center gap-1"><Bed className="h-3 w-3" /> 4 beds</span>
                                <span className="flex items-center gap-1"><Bath className="h-3 w-3" /> 3 baths</span>
                                <span className="flex items-center gap-1"><Users className="h-3 w-3" /> 8 guests</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all">
                        <div className="relative aspect-[4/3] bg-brand-primary flex flex-col justify-end p-6 text-white">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <div className="relative z-10">
                                <Badge variant="secondary" className="mb-2">New Listing</Badge>
                                <h3 className="text-2xl font-bold">Ocean Breeze Villa</h3>
                                <p className="text-sm opacity-80 flex items-center gap-1"><MapPin className="h-3 w-3" /> Malibu, CA</p>
                            </div>
                        </div>
                        <CardContent className="p-6">
                            <p className="text-sm text-muted-foreground line-clamp-2">Experience the ultimate coastal escape in this stunning modern villa with private beach access and panoramic views.</p>
                            <div className="grid grid-cols-2 gap-2 mt-4">
                                <Badge variant="outline" className="justify-center gap-1 font-normal"><Wind className="h-3 w-3" /> AC</Badge>
                                <Badge variant="outline" className="justify-center gap-1 font-normal"><Wifi className="h-3 w-3" /> Free Wifi</Badge>
                            </div>
                        </CardContent>
                        <CardFooter className="p-6 pt-0">
                            <Button className="w-full">View Details</Button>
                        </CardFooter>
                    </Card>
                </div>
            </ExampleSection>

            <ExampleSection title="Pricing & Service Cards">
                <div className="grid gap-6 md:grid-cols-2">
                    <Card className="border-brand-secondary/20 bg-brand-off-white">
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
                            <Button variant="secondary" className="w-full">Get Started</Button>
                        </CardFooter>
                    </Card>

                    <Card className="bg-brand-primary text-white border-none">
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
                            <Button className="w-full bg-brand-secondary text-white hover:bg-brand-secondary/90 border-none">Become a Member</Button>
                        </CardFooter>
                    </Card>
                </div>
            </ExampleSection>

            <ExampleSection title="Basic Cards">
                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Basic Title</CardTitle>
                            <CardDescription>Simple description for a basic card structure.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p>Standard card content with the default styles from shadcn/ui.</p>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline">Learn More</Button>
                        </CardFooter>
                    </Card>
                    <Card>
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
