import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { ExampleSection } from '../example-section';

export function TableExamples() {
    return (
        <>
            <ExampleSection title="Basic Table">
                <Table>
                    <TableCaption>A list of recent bookings</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Guest Name</TableHead>
                            <TableHead>Property</TableHead>
                            <TableHead>Check-in</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell>John Doe</TableCell>
                            <TableCell>Villa Sunset</TableCell>
                            <TableCell>2024-03-15</TableCell>
                            <TableCell className="text-right">$2,500</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Jane Smith</TableCell>
                            <TableCell>Beach House</TableCell>
                            <TableCell>2024-03-20</TableCell>
                            <TableCell className="text-right">$3,200</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Bob Johnson</TableCell>
                            <TableCell>Mountain Cabin</TableCell>
                            <TableCell>2024-03-25</TableCell>
                            <TableCell className="text-right">$1,800</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </ExampleSection>
        </>
    );
}
