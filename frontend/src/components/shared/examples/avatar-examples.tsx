import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ExampleSection } from '../example-section';

export function AvatarExamples() {
    return (
        <div className="space-y-12">
            {/* Airbnb Style Avatar Section */}
            <section id="avatar">
                <h2 className="text-xl font-semibold mb-4">Avatar</h2>
                <img 
                    className="w-12 h-12 rounded-full object-cover"
                    src="https://i.pravatar.cc/100"
                    alt="Avatar"
                />
            </section>

            <div className="grid gap-8 md:grid-cols-2">
                <ExampleSection title="Profile Styles">
                    <div className="flex flex-wrap gap-6 items-end">
                        <div className="space-y-2 text-center">
                            <Avatar size="lg" className="border-2 border-brand-secondary p-0.5">
                                <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" />
                                <AvatarFallback>JD</AvatarFallback>
                            </Avatar>
                            <p className="text-[10px] font-bold uppercase text-brand-secondary">Superhost</p>
                        </div>
                        <div className="space-y-2 text-center">
                            <Avatar className="rounded-xl h-12 w-12">
                                <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" />
                                <AvatarFallback>AS</AvatarFallback>
                            </Avatar>
                            <p className="text-[10px] font-bold uppercase text-muted-foreground">Partner</p>
                        </div>
                        <Avatar size="sm">
                            <AvatarFallback className="bg-brand-primary text-white">AM</AvatarFallback>
                        </Avatar>
                    </div>
                </ExampleSection>

                <ExampleSection title="User Activity">
                    <div className="flex gap-6">
                        <div className="relative">
                            <Avatar>
                                <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" />
                                <AvatarFallback>JL</AvatarFallback>
                            </Avatar>
                            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                        </div>
                        <div className="relative">
                            <Avatar>
                                <AvatarFallback className="bg-brand-cream text-brand-primary">WC</AvatarFallback>
                            </Avatar>
                            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-amber-500" />
                        </div>
                    </div>
                </ExampleSection>
            </div>

            <ExampleSection title="Avatar Group">
                <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">Joined by 42+ luxury travelers this month</p>
                    <div className="flex -space-x-3 overflow-hidden">
                        {[
                            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop"
                        ].map((src) => (
                            <Avatar key={src} className="inline-block border-2 border-white">
                                <AvatarImage src={src} />
                                <AvatarFallback>U</AvatarFallback>
                            </Avatar>
                        ))}
                        <div className="flex items-center justify-center h-10 w-10 rounded-full border-2 border-white bg-brand-cream text-brand-primary text-xs font-bold">
                            +12
                        </div>
                    </div>
                </div>
            </ExampleSection>
        </div>
    );
}
