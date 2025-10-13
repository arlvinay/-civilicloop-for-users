import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Map, List, Pin } from 'lucide-react';

import { MapPlaceholder } from '@/components/map-placeholder';
import { mockPickups } from '@/lib/mock-data';
import { WasteIcon } from '@/components/waste-icon';
import { formatDistanceToNow } from 'date-fns';

export default function CollectorDashboardPage() {
    const availableJobs = mockPickups.filter(p => p.status === 'requested');

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Job Board</h1>
        <p className="text-muted-foreground">
          {availableJobs.length} available job{availableJobs.length !== 1 && 's'}
        </p>
      </div>
      <Tabs defaultValue="map" className="flex-grow flex flex-col">
        <TabsList className="grid w-full grid-cols-2 max-w-sm mx-auto">
          <TabsTrigger value="map"><Map className="w-4 h-4 mr-2"/>Map View</TabsTrigger>
          <TabsTrigger value="list"><List className="w-4 h-4 mr-2"/>List View</TabsTrigger>
        </TabsList>
        <TabsContent value="map" className="flex-grow mt-4">
          <Card className="h-full">
            <CardContent className="p-0 h-full">
              <MapPlaceholder />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="list" className="flex-grow mt-4">
            <div className="space-y-4">
                {availableJobs.map(job => (
                    <Card key={job.id}>
                        <CardHeader className="flex flex-row items-start justify-between gap-4">
                            <div>
                                <CardTitle className="text-lg">{job.generatorName}</CardTitle>
                                <CardDescription className="flex items-center gap-1"><Pin className="w-3 h-3"/>{job.address}</CardDescription>
                            </div>
                             <div className="flex items-center gap-2">
                                {job.wasteTypes.map(wt => <WasteIcon key={wt} type={wt} />)}
                            </div>
                        </CardHeader>
                        <CardContent className="flex justify-between items-center">
                            <div className="text-sm text-muted-foreground">
                                <p>{job.quantityEstimate}</p>
                                <p>Requested {formatDistanceToNow(job.createdAt, { addSuffix: true })}</p>
                            </div>
                            <Button>View & Accept</Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
