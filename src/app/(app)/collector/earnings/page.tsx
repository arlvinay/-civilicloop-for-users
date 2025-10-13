import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { DollarSign, CreditCard } from 'lucide-react';
import { mockPickups } from '@/lib/mock-data';
import { format } from 'date-fns';
import { EarningsChart } from '@/components/charts';


export default function CollectorEarningsPage() {
    const recentTransactions = mockPickups
        .filter(p => p.status === 'completed' && p.collectorId === 'collector-A')
        .slice(0, 5)
        .map(p => ({...p, fee: ((p.estimatedWeightKg || 0) * 0.5).toFixed(2)})); // Mock fee calculation

    const thisWeekEarnings = 1050.50; // Mock data
    const thisMonthEarnings = 4320.00; // Mock data
  
  return (
    <div className="flex flex-col gap-4">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Earnings</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">This Week's Earnings</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${thisWeekEarnings.toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground">+5.2% from last week</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">This Month's Earnings</CardTitle>
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${thisMonthEarnings.toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground">+12.1% from last month</p>
                </CardContent>
            </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
                <CardHeader>
                    <CardTitle>Earnings Overview</CardTitle>
                    <CardDescription>Your earnings over the last week.</CardDescription>
                </CardHeader>
                <CardContent>
                    <EarningsChart />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Recent Transactions</CardTitle>
                    <CardDescription>Your most recent completed job payments.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Client</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentTransactions.map(tx => (
                                <TableRow key={tx.id}>
                                    <TableCell>{format(tx.pickupDate, 'MMM d, yyyy')}</TableCell>
                                    <TableCell className="font-medium">{tx.generatorName}</TableCell>
                                    <TableCell className="text-right">${tx.fee}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
