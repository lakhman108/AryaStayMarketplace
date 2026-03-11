import { ExampleSection } from '../example-section';

export function ProgressExamples() {
    return (
        <div className="space-y-12">
            {/* Airbnb Style Progress Section */}
            <section id="progress">
                <h2 className="text-xl font-semibold mb-4">Progress</h2>
                <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-brand-primary h-3 rounded-full w-1/2 transition-all duration-300"></div>
                </div>
            </section>

            <ExampleSection title="Booking Progress">
                <div className="space-y-6">
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="font-medium">Profile Completion</span>
                            <span className="text-muted-foreground">75%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-brand-primary h-2 rounded-full transition-all duration-500" style={{ width: '75%' }}></div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="font-medium">Property Setup</span>
                            <span className="text-muted-foreground">40%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-brand-secondary h-2 rounded-full transition-all duration-500" style={{ width: '40%' }}></div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="font-medium">Verification</span>
                            <span className="text-emerald-600 font-medium">Complete</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-emerald-500 h-2 rounded-full transition-all duration-500" style={{ width: '100%' }}></div>
                        </div>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Loading States">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <span className="text-sm font-medium">Uploading images...</span>
                        <div className="w-full bg-gray-200 rounded-full h-1">
                            <div className="bg-blue-500 h-1 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <span className="text-sm font-medium">Processing payment...</span>
                        <div className="w-full bg-gray-200 rounded-full h-1 overflow-hidden">
                            <div className="bg-gradient-to-r from-brand-primary to-brand-secondary h-1 rounded-full animate-pulse" style={{ width: '85%' }}></div>
                        </div>
                    </div>
                </div>
            </ExampleSection>
        </div>
    );
}