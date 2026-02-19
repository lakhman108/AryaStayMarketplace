'use client';

import { Badge } from '@/components/ui/badge';
import { Heart, MapPin, Home } from 'lucide-react';
import Image from 'next/image';
import { Card as UICard, CardContent as UICardContent, CardHeader as UICardHeader, CardTitle as UICardTitle } from '@/components/ui/card';

export function BrandGuidelinesDoc() {
    return (
        <div className="space-y-12 pb-20">
            {/* Header Section */}
            <div className="relative overflow-hidden rounded-3xl bg-brand-primary p-8 md:p-12 text-white">
                <div className="relative z-10 max-w-2xl">
                    <h2 className="text-4xl font-bold mb-4 italic">Elevating Every Stay.</h2>
                    <p className="text-brand-cream/80 text-lg leading-relaxed">
                        The Arya Stay brand represents the intersection of home-like comfort, global accessibility, and heartfelt hospitality. Our visual identity is designed to evoke elegance and trust.
                    </p>
                </div>
                <div className="absolute right-0 bottom-0 opacity-10 translate-x-1/4 translate-y-1/4 scale-150">
                    <Image src="/logo.svg" alt="" width={400} height={400} />
                </div>
            </div>

            {/* Logo Section */}
            <section className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="h-8 w-1 bg-brand-secondary rounded-full" />
                    <h3 className="text-2xl font-bold">Logo & Marks</h3>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <UICard className="border-brand-cream bg-white overflow-hidden group">
                        <UICardHeader className="bg-brand-off-white/50 border-b">
                            <UICardTitle className="text-sm font-bold uppercase tracking-widest text-brand-primary">Brown Variant (Light BGs)</UICardTitle>
                        </UICardHeader>
                        <UICardContent className="h-64 flex items-center justify-center p-12">
                            <div className="relative w-full h-full max-w-[240px] transition-transform group-hover:scale-105 duration-500">
                                <Image src="/logo-brown.svg" alt="Brown Logo" fill className="object-contain" />
                            </div>
                        </UICardContent>
                        <div className="px-6 py-3 bg-brand-cream/20 text-xs text-brand-primary/60 italic border-t">
                            Primary logo for all light-colored surfaces and marketing materials.
                        </div>
                    </UICard>

                    <UICard className="border-brand-primary/20 bg-brand-primary overflow-hidden group">
                        <UICardHeader className="bg-brand-primary/80 border-b border-white/10">
                            <UICardTitle className="text-sm font-bold uppercase tracking-widest text-brand-cream">Cream Variant (Dark BGs)</UICardTitle>
                        </UICardHeader>
                        <UICardContent className="h-64 flex items-center justify-center p-12">
                            <div className="relative w-full h-full max-w-[240px] transition-transform group-hover:scale-105 duration-500 brightness-0 invert opacity-90">
                                {/* Using the primary logo with CSS filters as placeholder if logo.svg is same as logo-brown but cream */}
                                <Image src="/logo.svg" alt="Cream Logo" fill className="object-contain" />
                            </div>
                        </UICardContent>
                        <div className="px-6 py-3 bg-white/5 text-xs text-brand-cream/60 italic border-t border-white/10 text-white">
                            Reserved for dark backgrounds, premium photography, and hero sections.
                        </div>
                    </UICard>
                </div>
            </section>

            {/* Icon Anatomy */}
            <section className="space-y-8 py-12">
                <div className="text-center max-w-xl mx-auto space-y-4">
                    <h3 className="text-2xl font-bold">The Icon Anatomy</h3>
                    <p className="text-muted-foreground text-sm">
                        Our icon is a geometric synthesis of our three core brand values.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {[
                        { icon: Home, title: "The House", desc: "Represents the warmth and stability of a home environment.", color: "bg-brand-primary" },
                        { icon: MapPin, title: "The Pin", desc: "Symbolizes exploration and our presence in global destinations.", color: "bg-brand-secondary" },
                        { icon: Heart, title: "The Heart", desc: "The core of Arya Stay — hospitality, care, and personalized luxury.", color: "bg-red-100 text-red-600" }
                    ].map((item) => (
                        <div key={item.title} className="flex flex-col items-center text-center p-8 rounded-3xl bg-brand-cream/10 border border-brand-cream/50 hover:shadow-xl hover:-translate-y-2 transition-all">
                            <div className={`p-4 rounded-full mb-6 ${item.color} ${!item.color.includes('text') ? 'text-white' : ''}`}>
                                <item.icon className="h-8 w-8" />
                            </div>
                            <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Color Palette */}
            <section className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="h-8 w-1 bg-brand-secondary rounded-full" />
                    <h3 className="text-2xl font-bold">Color Palette</h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { name: "Brand Primary", hex: "#513621", role: "Typography, Icons, Dark BGs", class: "bg-[#513621] text-white" },
                        { name: "Brand Secondary", hex: "#D17036", role: "Accents, CTA, Highlights", class: "bg-[#D17036] text-white" },
                        { name: "Brand Cream", hex: "#F4EBDC", role: "Surfaces, Dividers, Sub-brand", class: "bg-[#F4EBDC] text-brand-primary" },
                        { name: "Brand Off-White", hex: "#FAF9F6", role: "Page Background, Minimalist spaces", class: "bg-[#FAF9F6] text-brand-primary border" },
                    ].map((color) => (
                        <div key={color.name} className="flex flex-col gap-3">
                            <div className={`aspect-square rounded-2xl ${color.class} flex items-end p-4 shadow-sm border border-black/5`}>
                                <span className="font-mono text-xs font-bold opacity-80">{color.hex}</span>
                            </div>
                            <div>
                                <h5 className="font-bold text-sm tracking-tight">{color.name}</h5>
                                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{color.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Typography */}
            <section className="p-8 md:p-12 rounded-3xl bg-white border border-brand-cream shadow-sm flex flex-col md:flex-row gap-12 items-center">
                <div className="flex-1 space-y-4">
                    <Badge variant="outline" className="text-brand-secondary border-brand-secondary uppercase tracking-widest text-[10px] py-1 px-3">Typography</Badge>
                    <h3 className="text-3xl font-extrabold text-brand-primary">Nunito Sans</h3>
                    <p className="text-muted-foreground leading-relaxed">
                        A modern, rounded grotesque designed for clarity and approachability. We use varying weights to create strong visual hierarchies.
                    </p>
                    <div className="flex gap-4 pt-4">
                        <div className="h-10 w-10 border border-brand-cream rounded-lg flex items-center justify-center font-bold">Aa</div>
                        <div className="h-10 w-10 border border-brand-cream rounded-lg flex items-center justify-center font-medium">Aa</div>
                        <div className="h-10 w-10 border border-brand-cream rounded-lg flex items-center justify-center font-normal">Aa</div>
                    </div>
                </div>
                <div className="flex-1 bg-brand-off-white p-8 rounded-2xl w-full">
                    <div className="space-y-4 font-primary">
                        <div className="text-lg font-extrabold uppercase tracking-tighter italic">The quick brown fox jumps...</div>
                        <div className="text-5xl font-extrabold text-brand-secondary tracking-tight">H1 HEADING</div>
                        <div className="text-2xl font-bold text-brand-primary">Sub-heading Example</div>
                        <div className="text-sm leading-relaxed text-muted-foreground">Standard body text provides a soft reading experience for long-form property descriptions and brand stories.</div>
                    </div>
                </div>
            </section>
        </div>
    );
}
