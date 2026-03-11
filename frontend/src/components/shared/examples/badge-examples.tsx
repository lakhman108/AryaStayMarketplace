import { Badge } from '@/components/ui/badge';
import { ExampleSection } from '../example-section';
import { Check, Star, Zap, Info } from 'lucide-react';

export function BadgeExamples() {
    return (
        <div className="space-y-12">
            {/* Airbnb Style Badge Section */}
            <section id="badge">
                <h2 className="text-xl font-semibold mb-4">Badge</h2>
                <span className="bg-brand-primary text-white px-3 py-1 rounded-full text-xs font-medium">New</span>
            </section>

            <ExampleSection title="Brand Variants">
                <div className="flex flex-wrap gap-4 items-center">
                    <Badge className="bg-brand-primary hover:bg-brand-primary/90 rounded-full">Premium</Badge>
                    <Badge variant="secondary" className="bg-brand-secondary text-white hover:bg-brand-secondary/90 rounded-full">Featured</Badge>
                    <Badge className="bg-brand-cream text-brand-primary border-brand-primary/20 hover:bg-brand-cream/80 rounded-full">Voucher</Badge>
                    <Badge variant="outline" className="border-brand-primary text-brand-primary rounded-full">Corporate</Badge>
                </div>
            </ExampleSection>

            <ExampleSection title="Status Indicators (with Icons)">
                <div className="flex flex-wrap gap-4">
                    <Badge variant="outline" className="gap-1 border-emerald-500 text-emerald-600 bg-emerald-50/50 rounded-full">
                        <Check className="h-3 w-3" /> Available
                    </Badge>
                    <Badge variant="outline" className="gap-1 border-amber-500 text-amber-600 bg-amber-50/50 rounded-full">
                        <Zap className="h-3 w-3" /> Popular
                    </Badge>
                    <Badge variant="outline" className="gap-1 border-blue-500 text-blue-600 bg-blue-50/50 rounded-full">
                        <Info className="h-3 w-3" /> Verified
                    </Badge>
                    <Badge variant="outline" className="gap-1 border-brand-secondary text-brand-secondary bg-brand-secondary/5 rounded-full">
                        <Star className="h-3 w-3 fill-brand-secondary" /> Superhost
                    </Badge>
                </div>
            </ExampleSection>

            <ExampleSection title="Pill & Dot Badges">
                <div className="flex flex-wrap gap-8 items-center">
                    <div className="flex flex-wrap gap-2">
                        <Badge className="rounded-full px-3">Active</Badge>
                        <Badge variant="secondary" className="rounded-full px-3">Pending</Badge>
                        <Badge variant="outline" className="rounded-full px-3 border-gray-300">Closed</Badge>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="relative inline-flex">
                            <span className="text-sm font-medium">Messages</span>
                            <span className="absolute -top-1 -right-2 flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-secondary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-secondary"></span>
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            <span className="text-sm text-muted-foreground">Online</span>
                        </div>
                    </div>
                </div>
            </ExampleSection>
        </div>
    );
}
