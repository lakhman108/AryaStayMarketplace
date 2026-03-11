import { ExampleSection } from '../example-section';
import { Label } from '@/components/ui/label';

export function RadioExamples() {
    return (
        <div className="space-y-12">
            {/* Airbnb Style Radio Section */}
            <section id="radio">
                <h2 className="text-xl font-semibold mb-4">Radio</h2>
                <label className="flex gap-2 items-center cursor-pointer">
                    <input type="radio" name="example" className="w-4 h-4" />
                    <span>Option A</span>
                </label>
            </section>

            <ExampleSection title="Property Type Selection">
                <div className="space-y-4">
                    <h4 className="font-medium">What type of property are you listing?</h4>
                    <div className="grid gap-3 md:grid-cols-2">
                        <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-gray-300 cursor-pointer transition-colors">
                            <input type="radio" name="property-type" value="house" className="w-4 h-4" />
                            <div>
                                <div className="font-medium">House</div>
                                <div className="text-sm text-muted-foreground">A standalone home</div>
                            </div>
                        </label>
                        <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-gray-300 cursor-pointer transition-colors">
                            <input type="radio" name="property-type" value="apartment" className="w-4 h-4" />
                            <div>
                                <div className="font-medium">Apartment</div>
                                <div className="text-sm text-muted-foreground">A unit in a building</div>
                            </div>
                        </label>
                        <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-gray-300 cursor-pointer transition-colors">
                            <input type="radio" name="property-type" value="villa" className="w-4 h-4" />
                            <div>
                                <div className="font-medium">Villa</div>
                                <div className="text-sm text-muted-foreground">Luxury vacation home</div>
                            </div>
                        </label>
                        <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-gray-300 cursor-pointer transition-colors">
                            <input type="radio" name="property-type" value="cabin" className="w-4 h-4" />
                            <div>
                                <div className="font-medium">Cabin</div>
                                <div className="text-sm text-muted-foreground">Rustic retreat</div>
                            </div>
                        </label>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Booking Options">
                <div className="space-y-6">
                    <div className="space-y-3">
                        <h4 className="font-medium">Cancellation policy</h4>
                        <div className="space-y-2">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input type="radio" name="cancellation" value="flexible" className="w-4 h-4" />
                                <Label className="cursor-pointer">Flexible - Free cancellation up to 24 hours</Label>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input type="radio" name="cancellation" value="moderate" className="w-4 h-4" />
                                <Label className="cursor-pointer">Moderate - Free cancellation up to 5 days</Label>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input type="radio" name="cancellation" value="strict" className="w-4 h-4" />
                                <Label className="cursor-pointer">Strict - 50% refund up to 7 days</Label>
                            </label>
                        </div>
                    </div>
                </div>
            </ExampleSection>
        </div>
    );
}