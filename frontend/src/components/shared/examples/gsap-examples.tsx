'use client';

import React, { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ExampleSection } from '../example-section';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Play, ArrowRight, Star, Heart, Zap } from 'lucide-react';

gsap.registerPlugin(useGSAP);

export function GsapExamples() {
    const container = useRef<HTMLDivElement>(null);
    const [toggle, setToggle] = useState(false);

    const { contextSafe } = useGSAP({ scope: container });

    // 1. Basic Entry Animation
    useGSAP(() => {
        gsap.from('.basic-box', {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
        });
    }, { scope: container });

    // 2. Timeline Example
    const tlRef = useRef<gsap.core.Timeline | null>(null);

    const playTimeline = contextSafe(() => {
        if (tlRef.current) {
            tlRef.current.restart();
            return;
        }

        const tl = gsap.timeline();
        tl.to('.timeline-box', { x: 100, rotation: 360, borderRadius: '50%', duration: 0.8 })
            .to('.timeline-box', { y: 20, scale: 1.2, backgroundColor: '#D17036', duration: 0.5 })
            .to('.timeline-box', { x: 0, rotation: 0, borderRadius: '12px', scale: 1, backgroundColor: '#513621', duration: 0.8 });

        tlRef.current = tl;
    });

    // 3. Staggered Interaction
    const handleStagger = contextSafe(() => {
        gsap.to('.stagger-item', {
            y: -20,
            stagger: {
                each: 0.1,
                from: 'center',
            },
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut',
        });
    });

    // 4. Floating Animation
    useGSAP(() => {
        gsap.to('.floating-element', {
            y: -15,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });
    }, { scope: container });

    // 5. Simulated Scroll Reveal
    const handleReveal = contextSafe(() => {
        gsap.fromTo('.reveal-card',
            { y: 60, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: 'back.out(1.7)'
            }
        );
    });

    const handleResetReveal = contextSafe(() => {
        gsap.set('.reveal-card', { opacity: 0, y: 60 });
    });

    return (
        <div ref={container} className="space-y-16 pb-20">
            {/* Fundamentals */}
            <ExampleSection
                title="Entrance Animations"
                description="Elements sliding and fading in using staggers."
            >
                <div className="flex flex-wrap gap-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div
                            key={`entrance-${i}`}
                            className="basic-box size-24 rounded-2xl bg-brand-primary flex items-center justify-center text-white font-bold shadow-lg shadow-brand-primary/10"
                        >
                            {i}
                        </div>
                    ))}
                </div>
            </ExampleSection>

            {/* Timelines */}
            <ExampleSection
                title="Sequenced Timelines"
                description="Complex animations grouped and controlled by a timeline."
            >
                <div className="space-y-6">
                    <div className="timeline-box size-20 rounded-xl bg-brand-primary shadow-lg shadow-brand-primary/10" />
                    <div className="flex gap-2">
                        <Button onClick={playTimeline} size="sm" className="gap-2">
                            <Play className="size-4" /> Run Timeline
                        </Button>
                    </div>
                </div>
            </ExampleSection>

            {/* Hover & Magnetic Effects */}
            <ExampleSection
                title="Interactive Hover"
                description="Using contextSafe for high-performance event-driven animations."
            >
                <div className="flex flex-wrap gap-8">
                    <div
                        className="group relative size-32 rounded-full border-2 border-dashed border-brand-secondary/30 flex items-center justify-center cursor-pointer overflow-hidden transition-colors hover:border-brand-secondary"
                        onMouseEnter={(e) => {
                            gsap.to(e.currentTarget, { scale: 1.1, duration: 0.3 });
                            gsap.to('.hover-icon', { rotate: 360, scale: 1.2, color: '#D17036', duration: 0.6 });
                        }}
                        onMouseLeave={(e) => {
                            gsap.to(e.currentTarget, { scale: 1, duration: 0.3 });
                            gsap.to('.hover-icon', { rotate: 0, scale: 1, color: '#513621', duration: 0.6 });
                        }}
                    >
                        <Zap className="hover-icon size-8 text-brand-primary transition-colors" />
                    </div>

                    <div className="flex flex-col justify-center gap-2">
                        <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">Magnetic UI</h4>
                        <p className="max-w-xs text-xs text-muted-foreground leading-relaxed">Hover over the icon to see smooth transition controlled by GSAP instead of standard CSS transitions.</p>
                    </div>
                </div>
            </ExampleSection>

            {/* Floating Animation */}
            <ExampleSection
                title="Continuous Floating"
                description="Infinite loops for subtle background or decorative element movement."
            >
                <div className="flex justify-center p-12">
                    <div className="floating-element relative">
                        <div className="size-32 rounded-3xl bg-gradient-to-br from-brand-secondary to-brand-primary shadow-2xl flex items-center justify-center">
                            <Heart className="size-12 text-white fill-white/20" />
                        </div>
                        <div className="absolute -top-4 -right-4 size-12 rounded-full bg-brand-cream flex items-center justify-center border shadow-sm">
                            <Star className="size-6 text-brand-secondary fill-brand-secondary/20" />
                        </div>
                    </div>
                </div>
            </ExampleSection>

            {/* Staggered Grid/List */}
            <ExampleSection
                title="Staggered Grid Interaction"
                description="Triggering group animations from a single action."
            >
                <div className="space-y-6">
                    <div className="grid grid-cols-5 gap-2 max-w-sm">
                        {[101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115].map((id) => (
                            <div
                                key={id}
                                className="stagger-item size-8 rounded-md bg-brand-cream/50 border border-brand-cream shadow-sm"
                            />
                        ))}
                    </div>
                    <Button variant="outline" onClick={handleStagger} className="gap-2">
                        Trigger Wave <ArrowRight className="size-4" />
                    </Button>
                </div>
            </ExampleSection>

            {/* State Driven */}
            <ExampleSection
                title="React State + GSAP"
                description="Synchronizing React component state with animation cycles."
            >
                <div className="flex items-center gap-8 p-8 rounded-3xl bg-brand-off-white/50 border border-brand-cream">
                    <div className="relative w-20 h-10 bg-white rounded-full border border-brand-cream p-1 cursor-pointer overflow-hidden shadow-inner"
                        onClick={() => setToggle(!toggle)}
                    >
                        <div
                            className={`absolute top-1 left-1 size-8 rounded-full transition-all duration-500 shadow-md ${toggle ? 'translate-x-10 bg-brand-secondary' : 'translate-x-0 bg-brand-primary'}`}
                        />
                    </div>

                    <div className={`transition-all duration-500 flex items-center gap-3 ${toggle ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                        <div className="p-1 rounded-full bg-emerald-100">
                            <CheckIcon className="size-4 text-emerald-600" />
                        </div>
                        <span className="font-bold text-brand-primary tracking-tight">System Status: Active</span>
                    </div>
                </div>
            </ExampleSection>

            {/* Simulated Scroll/Reveal */}
            <ExampleSection
                title="Reveal Simulation"
                description="Using batch staggers for professional content appearance (Simulated)."
            >
                <div className="space-y-8">
                    <div className="flex gap-4">
                        <Button onClick={handleReveal} variant="secondary">Simulate Reveal</Button>
                        <Button onClick={handleResetReveal} variant="ghost">Reset Cards</Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <Card key={`reveal-${i}`} className="reveal-card opacity-0 border-brand-cream shadow-none overflow-hidden">
                                <div className="h-32 bg-brand-cream/30" />
                                <CardContent className="p-4 space-y-2">
                                    <div className="h-4 w-2/3 bg-brand-primary/20 rounded" />
                                    <div className="h-3 w-full bg-muted rounded" />
                                    <div className="h-3 w-full bg-muted rounded" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </ExampleSection>
        </div>
    );
}

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M20 6 9 17l-5-5" />
        </svg>
    )
}
