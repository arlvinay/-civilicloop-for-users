import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Pin, Truck, CheckCircle2 } from 'lucide-react';

import { mockPickups } from '@/lib/mock-data';
import { WasteIcon } from '@/components/waste-icon';
import { format } from 'date-fns';

export default function CollectorJobsPage() {
    const activeJobs = mockPickups.filter(p => p.collectorId === 'collector-A' && p.status === 'accepted');
    const completedJobs = mockPickups.filter(p => p.collectorId === 'collector-A' && p.status === 'completed');

  return (
    <div className="flex flex-col gap-4 h-full">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">My Jobs</h1>
        <Tabs defaultValue="active" className="flex-grow flex flex-col">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="active">
                    <Truck className="w-4 h-4 mr-2" />
                    Active Jobs ({activeJobs.length})
                </TabsTrigger>
                <TabsTrigger value="completed">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Completed Jobs ({completedJobs.length})
                </TabsTrigger>
            </TabsList>
            <TabsContent value="active" className="mt-4 space-y-4">
                {activeJobs.length > 0 ? activeJobs.map(job => (
                    <Card key={job.id}>
                        <CardHeader>
                            <CardTitle>Pickup for {job.generatorName}</CardTitle>
                            <CardDescription>Scheduled for {format(job.pickupDate, 'PPP, p')}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <p className="flex items-center gap-2"><Pin className="w-4 h-4 text-muted-foreground"/> {job.address}</p>
                            <div className="flex items-center gap-2">
                                <p className="font-medium">Waste:</p>
                                <div className="flex gap-2">
                                {job.wasteTypes.map(wt => <WasteIcon key={wt} type={wt} />)}
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="gap-2">
                            <Button><Truck className="w-4 h-4 mr-2" />Navigate</Button>
                            <Button variant="outline">Mark as Complete</Button>
                        </CardFooter>
                    </Card>
                )) : (
                    <p className="text-muted-foreground text-center py-8">You have no active jobs.</p>
                )}
            </TabsContent>
            <TabsContent value="completed" className="mt-4 space-y-4">
                {completedJobs.length > 0 ? completedJobs.map(job => (
                    <Card key={job.id}>
                        <CardHeader className="flex flex-row justify-between items-start">
                            <div>
                                <CardTitle>Pickup for {job.generatorName}</CardTitle>
                                <CardDescription>Completed on {format(job.pickupDate, 'PPP')}</CardDescription>
                            </div>
                            <Badge>+{job.pointsEarned} pts</Badge>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Collected {job.estimatedWeightKg}kg of waste from {job.address}.</p>
                        </CardContent>
                    </Card>
                )) : (
                    <p className="text-muted-foreground text-center py-8">You have no completed jobs.</p>
                )}
            </TabsContent>
        </Tabs>
    </div>
  );
}
