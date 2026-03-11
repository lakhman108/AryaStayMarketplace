import { ExampleSection } from '../example-section';
import { Star } from 'lucide-react';

export function RatingExamples() {
    return (
        <div className="space-y-12">
            {/* Airbnb Style Rating Section */}
            <section id="rating">
                <h2 className="text-xl font-semibold mb-4">Rating</h2>
                <div className="text-yellow-500 text-xl">★★★★★</div>
            </section>

            <ExampleSection title="Property Ratings">
                <div className="space-y-6">
                    <div className="flex items-center gap-2">
                        <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    className={`h-5 w-5 ${star <= 4 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                                />
                            ))}
                        </div>
                        <span className="text-sm font-semibold">4.92</span>
                        <span className="text-sm text-muted-foreground">(128 reviews)</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    className={`h-4 w-4 ${star <= 5 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                                />
                            ))}
                        </div>
                        <span className="text-sm font-semibold">5.0</span>
                        <span className="text-sm text-muted-foreground">(42 reviews)</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    className={`h-4 w-4 ${star <= 3 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                                />
                            ))}
                        </div>
                        <span className="text-sm font-semibold">3.2</span>
                        <span className="text-sm text-muted-foreground">(8 reviews)</span>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Interactive Rating">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Rate your stay</label>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    className="p-1 hover:scale-110 transition-transform"
                                >
                                    <Star className="h-6 w-6 text-gray-300 hover:text-yellow-400 hover:fill-yellow-400 transition-colors" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </ExampleSection>

            <ExampleSection title="Rating Breakdown">
                <div className="space-y-3">
                    {[
                        { stars: 5, count: 89, percentage: 70 },
                        { stars: 4, count: 25, percentage: 20 },
                        { stars: 3, count: 8, percentage: 6 },
                        { stars: 2, count: 3, percentage: 2 },
                        { stars: 1, count: 2, percentage: 2 },
                    ].map((rating) => (
                        <div key={rating.stars} className="flex items-center gap-3">
                            <span className="text-sm w-6">{rating.stars}</span>
                            <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                                <div 
                                    className="bg-yellow-400 h-2 rounded-full transition-all duration-500"
                                    style={{ width: `${rating.percentage}%` }}
                                ></div>
                            </div>
                            <span className="text-sm text-muted-foreground w-8">{rating.count}</span>
                        </div>
                    ))}
                </div>
            </ExampleSection>
        </div>
    );
}