import { ExampleSection } from '../example-section';
import { Label } from '@/components/ui/label';

export function SelectExamples() {
    return (
        <div className="space-y-12">
            {/* Airbnb Style Select Section */}
            <section id="select">
                <h2 className="text-xl font-semibold mb-4">Select</h2>
                <select className="border border-gray-300 rounded-lg px-4 py-2 bg-white transition-colors">
                    <option>Option 1</option>
                    <option>Option 2</option>
                </select>
            </section>

            <ExampleSection title="Property Details">
                <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label>Number of guests</Label>
                        <select className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white transition-colors">
                            <option value="">Select guests</option>
                            <option value="1">1 guest</option>
                            <option value="2">2 guests</option>
                            <option value="3">3 guests</option>
                            <option value="4">4 guests</option>
                            <option value="5">5+ guests</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <Label>Property location</Label>
                        <select className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white transition-colors">
                            <option value="">Select location</option>
                            <option value="goa">Goa, India</option>
                            <option value="kerala">Kerala, India</option>
                            <option value="rajasthan">Rajasthan, India</option>
                            <option value="himachal">Himachal Pradesh, India</option>
                            <option value="uttarakhand">Uttarakhand, India</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <Label>Bedrooms</Label>
                        <select className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white transition-colors">
                            <option value="">Select bedrooms</option>
                            <option value="1">1 bedroom</option>
                            <option value="2">2 bedrooms</option>
                            <option value="3">3 bedrooms</option>
                            <option value="4">4+ bedrooms</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <Label>Price range</Label>
                        <select className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white transition-colors">
                            <option value="">Select price range</option>
                            <option value="budget">₹2,000 - ₹5,000</option>
                            <option value="mid">₹5,000 - ₹10,000</option>
                            <option value="premium">₹10,000 - ₹20,000</option>
                            <option value="luxury">₹20,000+</option>
                        </select>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Booking Filters">
                <div className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="space-y-2">
                            <Label>Sort by</Label>
                            <select className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white transition-colors">
                                <option value="">Sort options</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Highest Rated</option>
                                <option value="newest">Newest First</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <Label>Property type</Label>
                            <select className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white transition-colors">
                                <option value="">Any type</option>
                                <option value="all">All types</option>
                                <option value="house">Houses</option>
                                <option value="apartment">Apartments</option>
                                <option value="villa">Villas</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <Label>Instant book</Label>
                            <select className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white transition-colors">
                                <option value="">Any booking</option>
                                <option value="all">All properties</option>
                                <option value="instant">Instant book only</option>
                            </select>
                        </div>
                    </div>
                </div>
            </ExampleSection>
        </div>
    );
}
