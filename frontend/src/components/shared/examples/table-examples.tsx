import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { ExampleSection } from '../example-section';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { MoreHorizontal, Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function TableExamples() {
    return (
        <div className="space-y-12">
            {/* Airbnb Style Table Section */}
            <section id="table">
                <h2 className="text-xl font-semibold mb-4">Table</h2>
                <table className="w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 text-left font-medium text-gray-900">Name</th>
                            <th className="p-3 text-left font-medium text-gray-900">Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-t border-gray-200">
                            <td className="p-3 text-gray-700">Villa</td>
                            <td className="p-3 text-gray-700">₹8000</td>
                        </tr>
                        <tr className="border-t border-gray-200">
                            <td className="p-3 text-gray-700">Apartment</td>
                            <td className="p-3 text-gray-700">₹5000</td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <ExampleSection title="Booking History (Premium)">
                <div className="rounded-xl border border-gray-200 overflow-hidden bg-white shadow-sm">
                    <Table>
                        <TableHeader className="bg-gray-50">
                            <TableRow>
                                <TableHead className="w-[250px]">Guest</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Property</TableHead>
                                <TableHead className="text-right">Price</TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { name: "Alice Thompson", email: "alice@example.com", status: "confirmed", property: "Arya Zen Retreat", price: "$1,250", initial: "AT" },
                                { name: "Mark Wilson", email: "mark.w@example.com", status: "pending", property: "Ocean Breeze Villa", price: "$890", initial: "MW" },
                                { name: "Sarah Connor", email: "sarah.c@sky.net", status: "cancelled", property: "Urban Loft Tech", price: "$450", initial: "SC" },
                            ].map((row) => (
                                <TableRow key={row.email} className="group hover:bg-gray-50 transition-colors">
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-8 w-8 border border-gray-200">
                                                <AvatarFallback className="bg-gray-100 text-gray-700 text-[10px]">{row.initial}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold">{row.name}</span>
                                                <span className="text-[10px] text-muted-foreground">{row.email}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant="outline"
                                            className={
                                                row.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                                                    row.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                                                        'bg-destructive/5 text-destructive border-destructive/20'
                                            }
                                        >
                                            {row.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground text-sm">{row.property}</TableCell>
                                    <TableCell className="text-right font-bold text-brand-primary">{row.price}</TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </ExampleSection>

            <ExampleSection title="Luxury Vouchers">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent border-gray-200">
                            <TableHead>Voucher Code</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Expiry</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {[
                            { code: "ARYA-SV-2024", type: "Stay Voucher", expiry: "Dec 31, 2024" },
                            { code: "ZEN-OFF-50", type: "Discount (50%)", expiry: "Jun 15, 2024" },
                        ].map((v) => (
                            <TableRow key={v.code} className="border-gray-200">
                                <TableCell className="font-mono text-brand-secondary font-bold">{v.code}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <div className="h-2 w-2 rounded-full bg-brand-secondary" />
                                        <span className="text-sm">{v.type}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-xs text-muted-foreground">{v.expiry}</TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Button variant="ghost" size="sm" className="h-8 px-2 rounded-lg"><Download className="h-3.5 w-3.5 mr-1" /> PDF</Button>
                                        <Button variant="ghost" size="sm" className="h-8 px-2 text-brand-secondary rounded-lg"><ExternalLink className="h-3.5 w-3.5" /></Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </ExampleSection>
        </div>
    );
}
