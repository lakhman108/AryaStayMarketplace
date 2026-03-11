import { ExampleSection } from '../example-section';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function PaginationExamples() {
    return (
        <div className="space-y-12">
            {/* Airbnb Style Pagination Section */}
            <section id="pagination">
                <h2 className="text-xl font-semibold mb-4">Pagination</h2>
                <div className="flex gap-2">
                    <button className="px-3 py-1 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors">1</button>
                    <button className="px-3 py-1 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors">2</button>
                    <button className="px-3 py-1 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors">3</button>
                </div>
            </section>

            <ExampleSection title="Property Listings Pagination">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="rounded-lg border-gray-300">
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            Previous
                        </Button>
                    </div>
                    
                    <div className="flex gap-1">
                        <Button variant="default" size="sm" className="rounded-lg">1</Button>
                        <Button variant="outline" size="sm" className="rounded-lg border-gray-300">2</Button>
                        <Button variant="outline" size="sm" className="rounded-lg border-gray-300">3</Button>
                        <span className="px-2 py-1 text-sm text-muted-foreground">...</span>
                        <Button variant="outline" size="sm" className="rounded-lg border-gray-300">12</Button>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="rounded-lg border-gray-300">
                            Next
                            <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Simple Pagination">
                <div className="flex items-center justify-center gap-2">
                    <Button variant="ghost" size="icon" className="rounded-lg">
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-sm text-muted-foreground">Page 2 of 8</span>
                    <Button variant="ghost" size="icon" className="rounded-lg">
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </ExampleSection>
        </div>
    );
}