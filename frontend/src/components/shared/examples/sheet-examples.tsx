import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetFooter,
    SheetClose,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ExampleSection } from '../example-section';
import { Filter, Bell } from 'lucide-react';

export function SheetExamples() {
    const sides = ['top', 'bottom', 'left', 'right'] as const;

    return (
        <div className="space-y-12">
            <ExampleSection title="Sheet Directions">
                <div className="grid grid-cols-2 gap-4 max-w-sm">
                    {sides.map((side) => (
                        <Sheet key={side}>
                            <SheetTrigger asChild>
                                <Button variant="outline" className="capitalize">
                                    Open {side}
                                </Button>
                            </SheetTrigger>
                            <SheetContent side={side} className="p-8">
                                <SheetHeader>
                                    <SheetTitle className="capitalize">{side} Panel</SheetTitle>
                                    <SheetDescription>
                                        Sliding in effortlessly from the {side} edge.
                                    </SheetDescription>
                                </SheetHeader>
                                <div className="py-8 flex flex-col gap-6">
                                    <p className="text-sm text-brand-primary/80 leading-relaxed">
                                        This is a standard {side} sheet implementation following brand guidelines.
                                        Designed for high-impact interactions and temporary workspace overlays.
                                    </p>
                                    <div className="h-48 bg-brand-cream/10 rounded-2xl border border-brand-cream border-dashed flex flex-col items-center justify-center italic text-muted-foreground gap-2">
                                        <div className="h-2 w-24 bg-brand-cream rounded-full" />
                                        <span>[Extended Content Area]</span>
                                    </div>
                                </div>
                                <SheetFooter className="mt-8 border-t pt-6">
                                    <SheetClose asChild>
                                        <Button className="w-full bg-brand-primary">Continue</Button>
                                    </SheetClose>
                                </SheetFooter>
                            </SheetContent>
                        </Sheet>
                    ))}
                </div>
            </ExampleSection>

            <ExampleSection title="Responsive Filter Sheet">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" className="gap-2">
                            <Filter className="h-4 w-4" /> Filters
                        </Button>
                    </SheetTrigger>
                    <SheetContent className="w-full sm:max-w-md p-0">
                        <div className="h-full flex flex-col">
                            <SheetHeader className="p-8 border-b">
                                <SheetTitle>Search Filters</SheetTitle>
                                <SheetDescription>Refine your property search criteria.</SheetDescription>
                            </SheetHeader>
                            <div className="flex-1 overflow-y-auto p-8 space-y-8">
                                <div className="space-y-4">
                                    <h4 className="font-bold text-sm uppercase tracking-wider text-brand-secondary">Property Type</h4>
                                    <div className="grid grid-cols-2 gap-3">
                                        {['Luxury Villa', 'Loft', 'Bungalow', 'Penthouse'].map(t => (
                                            <Button key={t} variant="ghost" className="justify-start font-normal border border-brand-cream/50 px-4">
                                                {t}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h4 className="font-bold text-sm uppercase tracking-wider text-brand-secondary">Amenities</h4>
                                    <div className="space-y-3">
                                        {['Private Pool', 'Gym Access', 'Heliport', 'Concierge'].map(a => (
                                            <div key={a} className="flex items-center gap-3 p-3 rounded-xl hover:bg-brand-cream/10 cursor-pointer border border-transparent hover:border-brand-cream/50 transition-all">
                                                <div className="h-5 w-5 rounded-md border-2 border-brand-cream flex-shrink-0" />
                                                <span className="text-sm font-medium">{a}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="p-8 border-t bg-brand-off-white/50">
                                <SheetFooter className="flex-row gap-3 sm:space-x-0">
                                    <SheetClose asChild>
                                        <Button variant="ghost" className="flex-1">Reset</Button>
                                    </SheetClose>
                                    <Button className="flex-1 bg-brand-primary">Apply Filters</Button>
                                </SheetFooter>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </ExampleSection>

            <ExampleSection title="Notification Sheet">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="secondary" className="gap-2 rounded-full px-5 h-12 shadow-sm border border-brand-cream/20">
                            <Bell className="h-5 w-5" />
                            <div className="bg-brand-secondary text-[10px] text-white rounded-full h-5 w-5 flex items-center justify-center -ml-1 border-2 border-white">3</div>
                        </Button>
                    </SheetTrigger>
                    <SheetContent className="w-full sm:max-w-sm p-8">
                        <SheetHeader className="mb-8">
                            <SheetTitle className="text-2xl">Notifications</SheetTitle>
                            <SheetDescription>Stay updated on your booking requests.</SheetDescription>
                        </SheetHeader>
                        <div className="space-y-6">
                            {[
                                { title: 'Booking Confirmed', time: '2h ago', text: 'Your stay at Arya Zen Retreat is confirmed.' },
                                { title: 'Message from Host', time: '5h ago', text: 'David sent you check-in instructions.' },
                                { title: 'New Destination', time: '1d ago', text: 'Luxury lofts in Tokyo are now available.' }
                            ].map((n) => (
                                <div key={n.title} className="flex gap-4 p-4 rounded-2xl hover:bg-brand-cream/10 transition-all border border-transparent hover:border-brand-cream/50">
                                    <div className="h-10 w-10 rounded-full bg-brand-secondary/10 flex items-center justify-center shrink-0">
                                        <Bell className="h-5 w-5 text-brand-secondary" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-bold truncate">{n.title}</p>
                                        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{n.text}</p>
                                        <p className="text-[10px] text-brand-secondary/60 uppercase font-bold tracking-wider mt-1">{n.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SheetContent>
                </Sheet>
            </ExampleSection>
        </div>
    );
}
