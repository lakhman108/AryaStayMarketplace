'use client';

import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
    BarChart,
    Bar,
    Cell,
    PieChart,
    Pie,
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ComposedChart,
    Legend,
    LineChart,
    Line
} from 'recharts';
import { useRef } from 'react';
import { ExampleSection } from '../example-section';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

const occupancyData = [
    { month: 'Jan', rate: 45, price: 120 },
    { month: 'Feb', rate: 52, price: 125 },
    { month: 'Mar', rate: 68, price: 140 },
    { month: 'Apr', rate: 75, price: 160 },
    { month: 'May', rate: 82, price: 180 },
    { month: 'Jun', rate: 94, price: 210 },
];

const revenueData = [
    { name: 'Jan', villas: 4000, condos: 2400, suites: 2400 },
    { name: 'Feb', villas: 3000, condos: 1398, suites: 2210 },
    { name: 'Mar', villas: 2000, condos: 9800, suites: 2290 },
    { name: 'Apr', villas: 2780, condos: 3908, suites: 2000 },
    { name: 'May', villas: 1890, condos: 4800, suites: 2181 },
    { name: 'Jun', villas: 2390, condos: 3800, suites: 2500 },
];

const guestDemographics = [
    { name: 'Couples', value: 45 },
    { name: 'Families', value: 30 },
    { name: 'Solo', value: 15 },
    { name: 'Business', value: 10 },
];

const satisfactionData = [
    { subject: 'Comfort', A: 120, B: 110, fullMark: 150 },
    { subject: 'Location', A: 98, B: 130, fullMark: 150 },
    { subject: 'Value', A: 86, B: 130, fullMark: 150 },
    { subject: 'Wifi', A: 99, B: 100, fullMark: 150 },
    { subject: 'Service', A: 85, B: 90, fullMark: 150 },
    { subject: 'Style', A: 65, B: 85, fullMark: 150 },
];

const COLORS = ['#513621', '#D17036', '#A38B78', '#E6D5C3'];

export function ChartExamples() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!containerRef.current) return;

        const cards = containerRef.current.querySelectorAll('.chart-card');
        gsap.from(cards, {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'expo.out'
        });
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="space-y-12">
            <div className="grid gap-8 md:grid-cols-2">
                <ExampleSection title="Occupancy & Pricing Strategy" description="Tracking monthly occupancy rates vs average nightly price">
                    <Card className="chart-card border-border/40 shadow-sm bg-card overflow-hidden">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-bold uppercase tracking-wider text-primary/70">Demand Insights</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[300px] w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <ComposedChart data={occupancyData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="month" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis yAxisId="left" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                                    <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Bar yAxisId="left" dataKey="rate" fill="#D17036" radius={[4, 4, 0, 0]} barSize={30} />
                                    <Line yAxisId="right" type="monotone" dataKey="price" stroke="#513621" strokeWidth={3} dot={{ fill: '#513621', r: 4 }} activeDot={{ r: 6 }} />
                                </ComposedChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </ExampleSection>

                <ExampleSection title="Guest Demographics" description="Analyzing user types to tailor property amenities and marketing">
                    <Card className="chart-card border-border/40 shadow-sm bg-card overflow-hidden">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-bold uppercase tracking-wider text-primary/70">Visitor Segments</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[300px] w-full mt-4 flex items-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={guestDemographics}
                                        innerRadius={70}
                                        outerRadius={95}
                                        paddingAngle={8}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {guestDemographics.map((entry, index) => (
                                            <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px' }}
                                    />
                                    <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </ExampleSection>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <ExampleSection title="Revenue Stack by Property Category" description="Diversification of income across different residence types">
                    <Card className="chart-card border-border/40 shadow-sm bg-card overflow-hidden">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-bold uppercase tracking-wider text-primary/70">Financial Overview</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[350px] w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={revenueData}>
                                    <defs>
                                        <linearGradient id="villasGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#513621" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#513621" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="condosGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#D17036" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#D17036" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.4} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} dy={10} fontSize={11} stroke="#94a3b8" />
                                    <YAxis axisLine={false} tickLine={false} fontSize={11} stroke="#94a3b8" tickFormatter={(v) => `$${v / 1000}k`} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px' }}
                                    />
                                    <Legend verticalAlign="top" align="right" iconType="rect" wrapperStyle={{ fontSize: '11px', paddingBottom: '20px' }} />
                                    <Area type="monotone" dataKey="villas" stackId="1" stroke="#513621" fill="url(#villasGradient)" strokeWidth={2.5} />
                                    <Area type="monotone" dataKey="condos" stackId="1" stroke="#D17036" fill="url(#condosGradient)" strokeWidth={2.5} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </ExampleSection>

                <ExampleSection title="Quality Assessment Radar" description="Comparing guest feedback across luxury vs boutique stays">
                    <Card className="chart-card border-border/40 shadow-sm bg-card overflow-hidden">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-bold uppercase tracking-wider text-primary/70">Stay Experience</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[350px] w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={satisfactionData}>
                                    <PolarGrid stroke="#e2e8f0" />
                                    <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={11} />
                                    <PolarRadiusAxis angle={30} domain={[0, 150]} axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={10} />
                                    <Radar name="Luxury Retreats" dataKey="A" stroke="#513621" fill="#513621" fillOpacity={0.5} />
                                    <Radar name="Boutique Condos" dataKey="B" stroke="#D17036" fill="#D17036" fillOpacity={0.5} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px' }}
                                    />
                                    <Legend iconType="circle" />
                                </RadarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </ExampleSection>
            </div>
        </div>
    );
}
