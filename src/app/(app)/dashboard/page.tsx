import Link from 'next/link';
import { PlusCircle, ArrowUpRight, Award, Recycle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { mockPickups, mockUser } from '@/lib/mock-data';
import { format } from 'date-fns';
import { summarizePickupHistory } from '@/ai/flows/summarize-pickup-history';
import { unstable_cache as cache } from 'next/cache';

const getAISummary = cache(
  async (pickupHistory: string) => {
    if (!pickupHistory) return { summary: null };
    return summarizePickupHistory({ pickupHistory });
  },
  ['ai-summary'],
  { revalidate: 3600 } // Cache for 1 hour
);


async function AIEmissionSummary() {
  // In a real app, you would fetch the user's full pickup history from the database
  const pickupHistoryText = mockPickups
    .filter((p) => p.status === 'completed')
    .map((p) => `On ${format(p.pickupDate, 'PPP')}, collected ${p.estimatedWeightKg}kg of ${p.wasteTypes.join(', ')}.`)
    .join('\n');
  
  const { summary } = await getAISummary(pickupHistoryText);

  if (!summary) {
    return (
      <CardContent>
        <p className="text-sm text-muted-foreground">
          You have no completed pickups yet. Schedule one to see your impact!
        </p>
      </CardContent>
    );
  }

  return (
    <CardContent>
      <p className="text-sm text-muted-foreground">{summary}</p>
    </CardContent>
  );
}

export default function DashboardPage() {
  const recentPickups = mockPickups.filter(p => p.generatorId === mockUser.uid).slice(0, 3);
  const totalRecycled = mockPickups
    .filter(p => p.status === 'completed' && p.generatorId === mockUser.uid)
    .reduce((acc, p) => acc + (p.estimatedWeightKg || 0), 0)
    .toFixed(1);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Dashboard</h1>
        <Button asChild>
          <Link href="/schedule">
            <PlusCircle className="h-4 w-4 mr-2" />
            Schedule a Pickup
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Recycled</CardTitle>
            <Recycle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRecycled} kg</div>
            <p className="text-xs text-muted-foreground">+15.2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reward Points</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockUser.points}</div>
            <p className="text-xs text-muted-foreground">+137 points this month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Pickups</CardTitle>
            <CardDescription>A summary of your last few pickups.</CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Waste Types</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Points</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {recentPickups.map((pickup) => (
                    <TableRow key={pickup.id}>
                        <TableCell className="font-medium">{format(pickup.pickupDate, 'MMM d, yyyy')}</TableCell>
                        <TableCell>
                            <div className="flex gap-1 flex-wrap">
                                {pickup.wasteTypes.map(wt => <Badge key={wt} variant="secondary">{wt}</Badge>)}
                            </div>
                        </TableCell>
                        <TableCell>
                            <Badge variant={pickup.status === 'completed' ? 'default' : 'outline'}>{pickup.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">{pickup.pointsEarned || '-'}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>Your Environmental Impact</CardTitle>
            <CardDescription>An AI-generated summary of your contributions.</CardDescription>
          </CardHeader>
          <AIEmissionSummary />
        </Card>
      </div>
    </div>
  );
}
