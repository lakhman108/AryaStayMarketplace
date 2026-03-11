import { ExampleSection } from '../example-section';
import { Label } from '@/components/ui/label';

export function CheckboxExamples() {
    return (
        <div className="space-y-12">
            {/* Airbnb Style Checkbox Section */}
            <section id="checkbox">
                <h2 className="text-xl font-semibold mb-4">Checkbox</h2>
                <label className="flex gap-2 items-center cursor-pointer">
                    <input type="checkbox" className="rounded border-gray-300 w-4 h-4" />
                    <span>Accept terms</span>
                </label>
            </section>

            <ExampleSection title="Property Amenities">
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="wifi" className="rounded border-gray-300 w-4 h-4" />
                            <Label htmlFor="wifi" className="cursor-pointer">Free WiFi</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="parking" className="rounded border-gray-300 w-4 h-4" />
                            <Label htmlFor="parking" className="cursor-pointer">Free parking</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="pool" className="rounded border-gray-300 w-4 h-4" />
                            <Label htmlFor="pool" className="cursor-pointer">Swimming pool</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="kitchen" className="rounded border-gray-300 w-4 h-4" />
                            <Label htmlFor="kitchen" className="cursor-pointer">Full kitchen</Label>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="ac" className="rounded border-gray-300 w-4 h-4" />
                            <Label htmlFor="ac" className="cursor-pointer">Air conditioning</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="pets" className="rounded border-gray-300 w-4 h-4" />
                            <Label htmlFor="pets" className="cursor-pointer">Pet friendly</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="gym" className="rounded border-gray-300 w-4 h-4" />
                            <Label htmlFor="gym" className="cursor-pointer">Fitness center</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="spa" className="rounded border-gray-300 w-4 h-4" />
                            <Label htmlFor="spa" className="cursor-pointer">Spa services</Label>
                        </div>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Booking Preferences">
                <div className="space-y-4">
                    <div className="space-y-3">
                        <h4 className="font-medium">Notification preferences</h4>
                        <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                                <input type="checkbox" id="email-updates" defaultChecked className="rounded border-gray-300 w-4 h-4" />
                                <Label htmlFor="email-updates" className="cursor-pointer">Email updates about bookings</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <input type="checkbox" id="sms-alerts" className="rounded border-gray-300 w-4 h-4" />
                                <Label htmlFor="sms-alerts" className="cursor-pointer">SMS alerts for check-in reminders</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <input type="checkbox" id="marketing" className="rounded border-gray-300 w-4 h-4" />
                                <Label htmlFor="marketing" className="cursor-pointer">Marketing communications</Label>
                            </div>
                        </div>
                    </div>
                </div>
            </ExampleSection>
        </div>
    );
}