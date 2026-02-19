'use client';

import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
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
    Legend
} from 'recharts';
import { ExampleSection } from '../example-section';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const data = [
    { name: 'Jan', value: 400, revenue: 2400 },
    { name: 'Feb', value: 300, revenue: 1398 },
    { name: 'Mar', value: 600, revenue: 3800 },
    { name: 'Apr', value: 800, revenue: 3908 },
    { name: 'May', value: 500, revenue: 4800 },
    { name: 'Jun', value: 900, revenue: 3800 },
];

const pieData = [
    { name: 'Villas', value: 400 },
    { name: 'Residences', value: 300 },
    { name: 'Bungalows', value: 300 },
    { name: 'Lofts', value: 200 },
];

const radarData = [
    { subject: 'Comfort', A: 120, B: 110, fullMark: 150 },
    { subject: 'Location', A: 98, B: 130, fullMark: 150 },
    { subject: 'Price', A: 86, B: 130, fullMark: 150 },
    { subject: 'Cleanliness', A: 99, B: 100, fullMark: 150 },
    { subject: 'Service', A: 85, B: 90, fullMark: 150 },
    { subject: 'Style', A: 65, B: 85, fullMark: 150 },
];

const COLORS = ['#513621', '#D17036', '#F4EBDC', '#AEC6CF'];

export function ChartExamples() {
    return (
        <div className="space-y-12">
            <div className="grid gap-8 md:grid-cols-2">
                <ExampleSection title="Booking Trends (Area Chart)">
                    <Card className="border-none shadow-sm bg-white">
                        <CardHeader>
                            <CardTitle className="text-sm font-medium">Monthly Stays</CardTitle>
                            <CardDescription>Visualizing growth over time</CardDescription>
                        </CardHeader>
                        <CardContent className="h-[300px] w-full pt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#D17036" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#D17036" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #F4EBDC', borderRadius: '8px' }}
                                        itemStyle={{ color: '#513621' }}
                                    />
                                    <Area type="monotone" dataKey="value" stroke="#D17036" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </ExampleSection>

                <ExampleSection title="Property Distribution (Pie Chart)">
                    <Card className="border-none shadow-sm bg-white">
                        <CardHeader>
                            <CardTitle className="text-sm font-medium">Portfolio Mix</CardTitle>
                            <CardDescription>Breakdown by property type</CardDescription>
                        </CardHeader>
                        <CardContent className="h-[300px] w-full pt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #F4EBDC', borderRadius: '8px' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </ExampleSection>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <ExampleSection title="Performance Metrics (Radar Chart)">
                    <Card className="border-none shadow-sm bg-white">
                        <CardHeader>
                            <CardTitle className="text-sm font-medium">Guest Satisfaction</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[350px] w-full pt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                    <PolarGrid stroke="#E5E7EB" />
                                    <PolarAngleAxis dataKey="subject" stroke="#9CA3AF" fontSize={12} />
                                    <PolarRadiusAxis angle={30} domain={[0, 150]} stroke="#9CA3AF" fontSize={10} />
                                    <Radar name="Luxury" dataKey="A" stroke="#513621" fill="#513621" fillOpacity={0.6} />
                                    <Radar name="Standard" dataKey="B" stroke="#D17036" fill="#D17036" fillOpacity={0.6} />
                                    <Legend />
                                </RadarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </ExampleSection>

                <ExampleSection title="Revenue vs Users (Composed Chart)">
                    <Card className="border-none shadow-sm bg-white">
                        <CardHeader>
                            <CardTitle className="text-sm font-medium">Integrated Growth</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[350px] w-full pt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <ComposedChart data={data}>
                                    <CartesianGrid stroke="#f5f5f5" vertical={false} />
                                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #F4EBDC', borderRadius: '8px' }}
                                    />
                                    <Legend />
                                    <Bar dataKey="revenue" barSize={20} fill="#513621" radius={[4, 4, 0, 0]} />
                                    <Area type="monotone" dataKey="value" fill="#D17036" stroke="#D17036" fillOpacity={0.2} />
                                </ComposedChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </ExampleSection>
            </div>
        </div>
    );
}
